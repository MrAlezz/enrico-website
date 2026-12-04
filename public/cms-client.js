(function(){
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeExternalUrl = value => {
    if(typeof value!=='string') return '';
    try {
      const url=new URL(value);
      return url.protocol==='https:' ? url.href : '';
    } catch {
      return '';
    }
  };
  const localized = (english, italian) => window.SITE_I18N
    ? window.SITE_I18N.text(english, italian)
    : english;
  const workDescription = work => {
    const descriptionIt = typeof work.descriptionIt === 'string' ? work.descriptionIt.trim() : '';
    const description = window.SITE_I18N?.language === 'it' && descriptionIt
      ? descriptionIt
      : work.description;
    return typeof description === 'string' ? description.trim() : '';
  };
  const unavailable = 'Non disponibile';
  const artworkInfoValue = (work, key) => {
    const language = window.SITE_I18N?.language === 'it' ? 'it' : 'en';
    const value = work.artworkInfo?.[key];
    if (typeof value === 'string') return value.trim() || unavailable;
    if (value && typeof value[language] === 'string') return value[language].trim() || unavailable;
    return unavailable;
  };
  const workDetails = details => {
    if (!details || !window.SITE_I18N || window.SITE_I18N.language === 'it') return details || '';
    return details
      .replace(/\bOlio su\b/gi, 'Oil on')
      .replace(/\bGrafite su\b/gi, 'Graphite on')
      .replace(/\bAerografo su\b/gi, 'Airbrush on')
      .replace(/\bPigmenti su\b/gi, 'Pigments on')
      .replace(/\bTela\b/gi, 'canvas')
      .replace(/\bCartone\b/gi, 'cardboard')
      .replace(/\bCarta\b/gi, 'paper')
      .replace(/\bLegno\b/gi, 'wood')
      .replace(/\bMetallo\b/gi, 'metal')
      .replace(/\bAltro substrato\b/gi, 'other substrate')
      .replace(/\s—\s/g, ' — ')
      .replace(/\s[xX]\s/g, ' × ');
  };
  function card(w, home){
    const description = workDescription(w);
    const detailUrl = `artwork.html?id=${encodeURIComponent(w.id)}`;
    return `<article class="work-card" id="${esc(w.id)}" data-category="${esc(w.category)}">
      <div class="work-image-wrapper"><img class="work-image" src="${esc(w.image||'')}" alt="${esc(w.title)}" loading="lazy"><div class="work-fallback"><span>${esc(w.title)}</span></div></div>
      <div class="work-info"><p class="panel__eyebrow">${esc(window.SITE_I18N ? window.SITE_I18N.category(w.category, w.technique) : w.technique||w.category)}</p><h3 class="panel__title">${esc(w.title)}</h3><a class="work-detail-link" href="${detailUrl}">${esc(localized('View artwork', 'Scopri l’opera'))} <span aria-hidden="true">↗</span></a><p class="panel__sub">${esc(workDetails(w.details))}</p>${description ? `<p class="work-desc">${esc(description)}</p>` : ''}<div><a class="btn btn--ghost" href="${home?'#contatti':'index.html#contatti'}">${esc(localized('Inquire', 'Richiedi informazioni'))}</a></div></div>
    </article>`;
  }

  function updateCounts(visibleWorks) {
    // Count by category
    const counts = {};
    visibleWorks.forEach(w => {
      counts[w.category] = (counts[w.category] || 0) + 1;
    });
    const total = visibleWorks.length;

    // Update sidebar counts
    document.querySelectorAll('.sidebar-filter').forEach(link => {
      const filter = link.getAttribute('data-filter');
      const countSpan = link.querySelector('.sidebar-count');
      if (countSpan) {
        if (filter === 'all') {
          countSpan.textContent = total;
        } else {
          const c = counts[filter] || 0;
          countSpan.textContent = String(c).padStart(2, '0');
        }
      }
    });

    // Update filter tab counts
    document.querySelectorAll('.filter-tab').forEach(btn => {
      const filter = btn.getAttribute('data-filter');
      if (filter === 'all') {
        btn.textContent = `All (${total})`;
      } else {
        const c = counts[filter] || 0;
        const label = filter.charAt(0).toUpperCase() + filter.slice(1);
        btn.textContent = `${label} (${c})`;
      }
    });

    // Update sidebar Artworks count on index.html
    const sidebarArtworksLink = document.querySelector('.sidebar-menu a[href="artworks.html"] .sidebar-count');
    if (sidebarArtworksLink) {
      sidebarArtworksLink.textContent = total;
    }
  }

  async function load(){
    try{
      const localContent=localStorage.getItem('enricoCmsLocalPreviewContent');
      const localPreview=localContent?JSON.parse(localContent):null;
      let publishedContent;
      try{
        const r=await fetch('/data/content.json?v='+Date.now(),{cache:'no-store'});
        if(!r.ok) throw new Error(`Contenuti pubblicati: HTTP ${r.status}`);
        publishedContent=await r.json();
      }catch(error){
        if(!localPreview) throw error;
        console.warn('CMS: uso l’anteprima locale perché il catalogo pubblicato non è disponibile',error);
      }
      const publishedWorks=Array.isArray(publishedContent?.works)?publishedContent.works:[];
      const previewWorks=Array.isArray(localPreview?.works)?localPreview.works:[];
      const publishedVisible=publishedWorks.filter(w=>w.visible!==false).length;
      const previewVisible=previewWorks.filter(w=>w.visible!==false).length;
      const previewIsComplete=localPreview &&
        previewWorks.length>=publishedWorks.length &&
        previewVisible>=publishedVisible;
      const d=previewIsComplete||!publishedContent?localPreview:publishedContent;
      window.CMS_CONTENT=d;
      if(localPreview&&publishedContent&&!previewIsComplete){
        console.warn('CMS: anteprima locale incompleta; mostro il catalogo completo pubblicato');
      }
      if(document.querySelector('#track')){
        const track=document.querySelector('#track');
        const isHome=location.pathname.endsWith('index.html')||location.pathname.endsWith('/');
        const featured=new Set(d.featuredWorkIds||[]);
        const list=(d.works||[]).filter(w=>w.visible!==false && (!isHome||featured.has(w.id)));
        track.innerHTML=list.map(w=>card(w,isHome)).join('');

        // Update dynamic counts after populating track
        updateCounts(list);
      }
      renderArtworkDetail(d);
      if(d.site){
        const h=document.querySelector('.hero-content h1'); if(h) h.textContent=d.site.homeTitle||h.textContent;
        const eyebrow=document.querySelector('#heroEyebrow'); if(eyebrow) eyebrow.textContent=d.site.eyebrow||eyebrow.textContent;
        const hs=document.querySelector('.hero-content .panel__sub--serif'); if(hs) hs.textContent=d.site.homeSubtitle||hs.textContent;
        const an=document.querySelector('.about__name'); if(an) an.textContent=d.site.aboutName||an.textContent;
        const bio=document.querySelector('.about__bio'); if(bio && Array.isArray(d.site.aboutBio)) bio.innerHTML=d.site.aboutBio.map(p=>`<p>${esc(p)}</p>`).join('');
        const email=document.querySelector('#emailText'); if(email) email.textContent=d.site.contactEmail||email.textContent;
        const contactCopy=document.querySelector('#contactCopy'); if(contactCopy) contactCopy.textContent=d.site.contactText||contactCopy.textContent;
        const studio=document.querySelector('#studioText'); if(studio) studio.textContent=d.site.studio||studio.textContent;
      }
      if(Array.isArray(d.aboutSections)) d.aboutSections.forEach(s=>{
        const section=document.getElementById(s.id); if(!section) return;
        const title=section.querySelector('.page-section__title'); if(title) title.textContent=s.title;
        const prose=section.querySelector('.prose'); if(prose && typeof s.html==='string') prose.innerHTML=s.html;
      });
      if(window.SITE_I18N) window.SITE_I18N.apply();
    }catch(e){ console.warn('CMS: impossibile caricare i contenuti',e); }
  }
  function renderArtworkDetail(content) {
    const container=document.querySelector('#artworkDetail');
    if(!container) return;
    const id=new URLSearchParams(location.search).get('id');
    const work=(content.works||[]).find(item=>item.id===id && item.visible!==false);
    if(!work){
      container.innerHTML=`<div class="artwork-not-found"><p>${esc(localized('Artwork not found', 'Opera non trovata'))}</p><a class="btn btn--ghost" href="artworks.html">${esc(localized('Back to all artworks', 'Torna a tutte le opere'))}</a></div>`;
      document.title=`${localized('Artwork not found', 'Opera non trovata')} — #ENRICO.`;
      return;
    }
    const title=String(work.title||'');
    const image=String(work.image||'');
    const details=workDetails(work.details);
    const category=window.SITE_I18N ? window.SITE_I18N.category(work.category,work.technique) : work.technique||work.category;
    const description=workDescription(work);
    const sourceUrl=safeExternalUrl(work.sourceUrl);
    const url=location.href;
    const descriptionText=description||`${title} — ${category}${details?`, ${details}`:''}.`;
    container.innerHTML=`<article class="artwork-detail">
      <div class="artwork-detail__image"><img src="${esc(image)}" alt="${esc(title)}"><button class="artwork-zoom" type="button" aria-label="${esc(localized('Enlarge artwork', 'Ingrandisci opera'))}">+</button></div>
      <div class="artwork-detail__info">
        <a class="artwork-back" href="artworks.html">← ${esc(localized('All artworks', 'Tutte le opere'))}</a>
        <p class="panel__eyebrow">${esc(category)}</p>
        <h1 class="panel__title">${esc(title)}</h1>
        <p class="panel__sub">${esc(details)}</p>
        <div class="artwork-detail__actions">
          <a class="btn btn--solid" href="index.html#contatti">${esc(localized('Inquire about this work', 'Richiedi informazioni'))}</a>
          <button class="artwork-share" type="button" data-share-url="${esc(url)}">${esc(localized('Share artwork', 'Condividi opera'))}</button>
          ${sourceUrl?`<a class="artwork-share" href="${esc(sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(localized('Source: ArtMajeur listing', 'Fonte: scheda ArtMajeur'))}</a>`:''}
        </div>
      </div>
    </article>
    <section class="artwork-about" aria-labelledby="artworkAboutTitle">
      <h2 class="artwork-about__title" id="artworkAboutTitle">${esc(localized('About this artwork', 'Informazioni sull’opera'))}</h2>
      <div class="artwork-about__grid">
        <div class="artwork-about__description">
          <h3 class="artwork-about__label">${esc(localized('Artwork description', 'Descrizione dell’opera'))}</h3>
          <p>${esc(description || unavailable)}</p>
        </div>
        <dl class="artwork-about__facts">
          <div><dt>${esc(localized('Classification', 'Classificazione'))}</dt><dd>${esc(artworkInfoValue(work, 'classification'))}</dd></div>
          <div><dt>${esc(localized('Techniques', 'Tecniche'))}</dt><dd>${esc(artworkInfoValue(work, 'techniques'))}</dd></div>
          <div><dt>${esc(localized('Dimensions', 'Dimensioni'))}</dt><dd>${esc(artworkInfoValue(work, 'dimensions'))}</dd></div>
          <div><dt>${esc(localized('Framing', 'Cornice'))}</dt><dd>${esc(artworkInfoValue(work, 'framing'))}</dd></div>
        </dl>
      </div>
    </section>`;
    document.title=`${title} — #ENRICO.`;
    const metaDescription=document.querySelector('meta[name="description"]');
    if(metaDescription) metaDescription.content=descriptionText;
    const ogTitle=document.querySelector('meta[property="og:title"]');
    if(ogTitle) ogTitle.content=`${title} — #ENRICO.`;
    const ogDescription=document.querySelector('meta[property="og:description"]');
    if(ogDescription) ogDescription.content=descriptionText;
    const ogImage=document.querySelector('meta[property="og:image"]');
    if(ogImage && image) ogImage.content=new URL(image,location.href).href;
    const share=container.querySelector('.artwork-share');
    share.addEventListener('click',async()=>{
      const shareData={title:`${title} — #ENRICO.`,text:descriptionText,url};
      if(navigator.share){
        await navigator.share(shareData);
        return;
      }
      try{
        await navigator.clipboard.writeText(url);
        share.textContent=localized('Link copied', 'Link copiato');
      }catch(error){
        console.error('Unable to copy artwork link',error);
        share.textContent=url;
      }
    });
    const imageElement=container.querySelector('.artwork-detail__image img');
    container.querySelector('.artwork-zoom').addEventListener('click',()=>{
      const modal=document.querySelector('#lightboxModal');
      const modalImage=document.querySelector('#lightboxImg');
      modalImage.src=imageElement.src;
      modalImage.alt=imageElement.alt;
      modal.classList.add('active');
    });
    imageElement.addEventListener('error',()=>{
      container.querySelector('.artwork-detail__image').classList.add('image-missing');
    });
  }
  window.addEventListener('site-language-change',()=>{
    if(window.CMS_CONTENT) renderArtworkDetail(window.CMS_CONTENT);
  });
  window.CMS_READY=load();
})();