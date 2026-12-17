(function(){
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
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
    const value = work.artworkInfo?.[key];
    const language = window.SITE_I18N?.language === 'it' ? 'it' : 'en';
    const candidates = typeof value === 'string'
      ? [value]
      : value && typeof value === 'object'
        ? [value[language], value.en, value.it]
        : [];
    return candidates.find(candidate =>
      typeof candidate === 'string' &&
      candidate.trim() &&
      !/^(?:non disponibile|not available)$/i.test(candidate.trim())
    )?.trim() || unavailable;
  };
  const formattedDimensions = work => {
    const dimensions = artworkInfoValue(work, 'dimensions');
    const match = /^(?:Height|Altezza)\s*([\d.,]+)\s*cm\s*,?\s*(?:Width|larghezza)\s*([\d.,]+)\s*cm$/i.exec(dimensions);
    if (!match) return dimensions;
    return `${localized('Height', 'Altezza')} ${match[1]} cm × ${localized('width', 'larghezza')} ${match[2]} cm`;
  };
  function card(w, home){
    const description = home ? workDescription(w) : '';
    const detailUrl = `artwork.html?id=${encodeURIComponent(w.id)}`;
    const year = artworkInfoValue(w, 'year');
    const yearLabel = year === unavailable ? localized('Year not recorded', 'Anno non indicato') : year;
    const techniques = artworkInfoValue(w, 'techniques');
    const dimensions = formattedDimensions(w);
    return `<article class="work-card" id="${esc(w.id)}" data-category="${esc(w.category)}">
      <a class="work-image-wrapper" href="${detailUrl}" aria-label="${esc(localized('View artwork', 'Scopri l’opera'))}: ${esc(w.title)}"><img class="work-image" src="${esc(w.image||'')}" alt="${esc(w.title)}" loading="lazy"><div class="work-fallback"><span>${esc(w.title)}</span></div></a>
      <div class="work-info"><p class="panel__eyebrow">${esc([window.SITE_I18N ? window.SITE_I18N.category(w.category, w.technique) : w.technique||w.category, yearLabel].filter(Boolean).join(' · '))}</p><h3 class="panel__title">${esc(w.title)}</h3><a class="work-detail-link" href="${detailUrl}">${esc(localized('View artwork', 'Scopri l’opera'))} <span aria-hidden="true">↗</span></a><p class="panel__sub">${techniques !== unavailable ? `<span class="work-metadata__techniques">${esc(techniques)}</span>` : ''}${dimensions !== unavailable ? `<span class="work-metadata__dimensions">${esc(dimensions)}</span>` : ''}</p>${description ? `<p class="work-desc">${esc(description)}</p>` : ''}<div><a class="btn btn--ghost" href="${home?'#contatti':'index.html#contatti'}">${esc(localized('Inquire', 'Richiedi informazioni'))}</a></div></div>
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
        btn.textContent = `${localized('All', 'Tutte')} (${total})`;
      } else {
        const c = counts[filter] || 0;
        const label = window.SITE_I18N
          ? window.SITE_I18N.category(filter, filter)
          : filter.charAt(0).toUpperCase() + filter.slice(1);
        btn.textContent = `${label} (${c})`;
      }
    });

    // Update sidebar Artworks count on index.html
    const sidebarArtworksLink = document.querySelector('.sidebar-menu a[href="artworks.html"] .sidebar-count');
    if (sidebarArtworksLink) {
      sidebarArtworksLink.textContent = total;
    }
  }

  function shuffleWorks(works) {
    const shuffled=[...works];
    for(let index=shuffled.length-1;index>0;index--){
      const swapIndex=Math.floor(Math.random()*(index+1));
      [shuffled[index],shuffled[swapIndex]]=[shuffled[swapIndex],shuffled[index]];
    }
    return shuffled;
  }

  function renderTrack(content) {
    const track=document.querySelector('#track');
    if(!track) return;
    const isHome=location.pathname.endsWith('index.html')||location.pathname.endsWith('/');
    const featured=new Set(content.featuredWorkIds||[]);
    const visibleWorks=(content.works||[]).filter(w=>w.visible!==false);
    const featuredWorks=visibleWorks.filter(w=>featured.has(w.id));
    const homePool=featuredWorks.length>4?featuredWorks:visibleWorks;
    const list=isHome
      ? shuffleWorks(homePool).slice(0,4)
      : visibleWorks;
    track.innerHTML=list.map(w=>card(w,isHome)).join('');
    updateCounts(visibleWorks);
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
      renderTrack(d);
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
      if(window.SITE_I18N) {
        window.SITE_I18N.applyAbout(d);
        window.SITE_I18N.apply();
      }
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
    const category=window.SITE_I18N ? window.SITE_I18N.category(work.category,work.technique) : work.technique||work.category;
    const description=workDescription(work);
    const technique=String(work.technique||category);
    const url=location.href;
    const artist=artworkInfoValue(work, 'artist');
    const yearValue=artworkInfoValue(work,'year');
    const year=yearValue===unavailable?'':yearValue;
    const yearLabel=year||localized('Year not recorded','Anno non indicato');
    const imageAlt=[title,technique,year].filter(Boolean).join(', ');
    const styles=Array.isArray(work.artworkInfo?.styles)
      ? work.artworkInfo.styles
        .map(style => typeof style === 'string'
          ? style.trim()
          : style && typeof style === 'object'
            ? String(style[window.SITE_I18N?.language==='it'?'it':'en'] || style.en || style.it || '').trim()
            : '')
        .filter(style => style && style !== unavailable)
      : [];
    const facts=[
      [localized('Artist', 'Artista'), artist],
      [localized('Year', 'Anno'), yearLabel],
      [localized('Techniques', 'Tecniche'), artworkInfoValue(work, 'techniques')],
      [localized('Dimensions', 'Dimensioni'), formattedDimensions(work)],
      [localized('Framing', 'Cornice'), artworkInfoValue(work, 'framing')],
      [localized('Style', 'Stile'), styles.join(', ')]
    ].filter(([, value]) => value && value !== unavailable);
    const relatedWorks=(content.works||[])
      .filter(item=>item.id!==work.id&&item.visible!==false)
      .sort((a,b)=>Number(b.category===work.category)-Number(a.category===work.category))
      .slice(0,4);
    const descriptionText=description||`${title} — ${category}${year!==unavailable?`, ${year}`:''}.`;
    container.innerHTML=`<a class="artwork-back" href="artworks.html">← ${esc(localized('All artworks', 'Tutte le opere'))}</a>
    <header class="artwork-detail__heading">
      <p class="artwork-detail__kicker">${esc(category)}</p>
      <h1 class="panel__title">${esc(title)}</h1>
    </header>
    <article class="artwork-detail">
      <div class="artwork-detail__main">
        <figure class="artwork-detail__image"><img src="${esc(image)}" alt="${esc(imageAlt)}"><figcaption class="artwork-detail__caption"><span>${esc([category,yearLabel].filter(Boolean).join(' · '))}</span></figcaption><button class="artwork-zoom" type="button" aria-label="${esc(localized('Enlarge artwork', 'Ingrandisci opera'))}">+</button></figure>
      </div>
      <aside class="artwork-detail__side">
        <h2 class="artwork-detail__side-kicker">${esc(localized('Artwork details', 'Dettagli opera'))}</h2>
        <dl class="artwork-detail__summary">
          ${facts.map(([label, value])=>`<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}
        </dl>
        <div class="artwork-detail__actions">
          <a class="artwork-inquiry" href="index.html#contatti">${esc(localized('Inquire about this work', 'Richiedi informazioni'))} <span aria-hidden="true">↗</span></a>
          <button class="artwork-share" type="button" data-share-url="${esc(url)}">${esc(localized('Share artwork', 'Condividi opera'))}</button>
        </div>
        ${description?`<section class="artwork-about" aria-labelledby="artworkAboutTitle">
          <h2 class="artwork-about__title" id="artworkAboutTitle">${esc(localized('About this artwork', 'L’opera'))}</h2>
          <p class="artwork-about__description">${esc(description)}</p>
        </section>`:''}
      </aside>
    </article>
    <section class="artwork-related" aria-labelledby="artworkRelatedTitle">
      <h2 id="artworkRelatedTitle">${esc(localized('More works from Vuce', 'Altre opere di Vuce'))}</h2>
      <div class="artwork-related__grid">
        ${relatedWorks.map(item=>{
          const itemCategory=window.SITE_I18N ? window.SITE_I18N.category(item.category,item.technique) : item.technique||item.category;
          const itemYear=artworkInfoValue(item,'year');
          const itemAlt=[item.title,item.technique||itemCategory,itemYear!==unavailable?itemYear:''].filter(Boolean).join(', ');
          const itemMeta=[itemCategory,itemYear!==unavailable?itemYear:''].filter(Boolean).join(' · ');
          return `<a class="artwork-related__card" href="artwork.html?id=${encodeURIComponent(item.id)}">
          ${item.image?`<img src="${esc(item.image)}" alt="${esc(itemAlt)}" loading="lazy">`:''}
          <span>${esc(item.title)}</span><small>${esc(itemMeta)}</small>
        </a>`;
        }).join('')}
      </div>
      <a class="artwork-related__all" href="artworks.html">${esc(localized('View all artworks', 'Tutte le opere'))} ↗</a>
    </section>`;
    const artworkTitle=container.querySelector('.artwork-detail__heading .panel__title');
    const fitArtworkTitle=()=>{
      artworkTitle.style.fontSize='';
      const availableWidth=artworkTitle.clientWidth;
      const titleWidth=artworkTitle.scrollWidth;
      if(titleWidth>availableWidth){
        const baseSize=parseFloat(getComputedStyle(artworkTitle).fontSize);
        artworkTitle.style.fontSize=`${baseSize*availableWidth/titleWidth*0.98}px`;
      }
    };
    fitArtworkTitle();
    window.addEventListener('resize',fitArtworkTitle,{passive:true});
    document.fonts?.ready.then(fitArtworkTitle);
    document.title=`${title} — #ENRICO.`;
    const metaDescription=document.querySelector('meta[name="description"]');
    if(metaDescription) metaDescription.content=descriptionText;
    const ogTitle=document.querySelector('meta[property="og:title"]');
    if(ogTitle) ogTitle.content=`${title} — #ENRICO.`;
    const ogDescription=document.querySelector('meta[property="og:description"]');
    if(ogDescription) ogDescription.content=descriptionText;
    const ogImage=document.querySelector('meta[property="og:image"]');
    if(ogImage && image) ogImage.content=new URL(image,location.href).href;
    const ogUrl=document.querySelector('meta[property="og:url"]');
    if(ogUrl) ogUrl.content=url;
    const share=container.querySelector('.artwork-share');
    share.addEventListener('click',async()=>{
      const shareData={title:`${title} — #ENRICO.`,text:descriptionText,url};
      if(navigator.share){
        try {
          await navigator.share(shareData);
        } catch(error) {
          if(error?.name !== 'AbortError') console.error('Unable to share artwork',error);
        }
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
    imageElement.loading='eager';
    imageElement.decoding='async';
    const openImage=trigger=>{
      const modal=document.querySelector('#lightboxModal');
      const modalImage=document.querySelector('#lightboxImg');
      modalImage.src=imageElement.src;
      modalImage.alt=imageElement.alt;
      modal.dataset.returnFocus=trigger===imageElement?'image':'zoom';
      modal.classList.add('active');
      document.body.classList.add('lightbox-open');
      document.querySelector('#lightboxClose')?.focus();
    };
    imageElement.setAttribute('role','button');
    imageElement.setAttribute('tabindex','0');
    imageElement.setAttribute('aria-haspopup','dialog');
    imageElement.setAttribute('aria-label',`${localized('Enlarge artwork', 'Ingrandisci opera')}: ${title}`);
    imageElement.addEventListener('click',()=>openImage(imageElement));
    imageElement.addEventListener('keydown',event=>{
      if(event.key==='Enter'||event.key===' '){
        event.preventDefault();
        openImage(imageElement);
      }
    });
    container.querySelector('.artwork-zoom').addEventListener('click',event=>openImage(event.currentTarget));
    imageElement.addEventListener('error',()=>{
      container.querySelector('.artwork-detail__image').classList.add('image-missing');
    });
  }
  window.CMS_READY=load();
})();