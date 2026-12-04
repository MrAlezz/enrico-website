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
    if (typeof value === 'string') return value.trim() || unavailable;
    if (value && typeof value.en === 'string') return value.en.trim() || unavailable;
    return unavailable;
  };
  const artworkLicenseValue = (work, key) => {
    const value = work.artworkInfo?.imageLicense?.[key];
    if (typeof value === 'string') return value.trim() || unavailable;
    if (value && typeof value.en === 'string') return value.en.trim() || unavailable;
    return unavailable;
  };
  const artworkLicensePermission = (work, key) => {
    const value = work.artworkInfo?.imageLicense?.permissions?.[key];
    if (typeof value === 'string') return value.trim() || unavailable;
    if (value && typeof value.en === 'string') return value.en.trim() || unavailable;
    return unavailable;
  };
  const techniqueDescriptions = {
    Oil: ['Pigments bound with oil are applied in layers to build color, texture and depth.', 'Pigmenti legati con olio vengono stesi a strati per costruire colore, materia e profondità.'],
    Ink: ['A fluid drawing medium that creates marks ranging from fine lines to expressive washes.', 'Un medium fluido che permette di ottenere segni sottili e campiture espressive.'],
    Charcoal: ['A carbon-based drawing medium valued for deep blacks and a broad range of marks.', 'Un medium da disegno a base di carbonio, usato per neri intensi e segni di diversa ampiezza.'],
    Chalk: ['A soft mineral drawing medium used for precise lines and broad tonal passages.', 'Un medium minerale morbido, adatto a linee precise e passaggi tonali ampi.'],
    Graphite: ['A pencil-based medium suited to precise lines and gradual changes in tone.', 'Un medium a matita adatto a linee precise e sfumature tonali graduali.'],
    'Conté': ['A compact drawing stick that produces dense, controlled marks.', 'Uno strumento compatto da disegno che produce segni densi e controllati.'],
    Pigments: ['Color particles applied to create the work’s surface and tonal range.', 'Particelle di colore applicate per creare la superficie e la gamma tonale dell’opera.'],
    Airbrush: ['A spray technique that lays down fine, even layers of color.', 'Una tecnica a spruzzo che applica strati di colore fini e uniformi.'],
    Pencil: ['A graphite or colored core used for controlled lines and shading.', 'Una mina di grafite o colorata usata per tracciare linee e sfumature controllate.'],
    Silverpoint: ['A fine metal stylus that leaves delicate marks on a prepared surface.', 'Una punta metallica sottile che lascia segni delicati su una superficie preparata.'],
    Enamel: ['A durable coating used to add color and a distinct surface finish.', 'Un rivestimento resistente che aggiunge colore e una finitura caratteristica.'],
    Acrylic: ['A water-based paint that dries quickly to a flexible, durable film.', 'Una pittura a base d’acqua che asciuga rapidamente formando una pellicola resistente e flessibile.'],
    Pastel: ['A dry pigment medium applied directly to the surface in soft, textured strokes.', 'Un medium secco a pigmento, applicato direttamente con tratti morbidi e materici.'],
    Lacquer: ['A coating that dries to a hard, smooth finish.', 'Un rivestimento che asciuga formando una finitura dura e liscia.'],
    Wax: ['A binding medium that gives pigment a dense, tactile surface.', 'Un medium legante che conferisce al pigmento una superficie densa e materica.'],
    Watercolor: ['A transparent water-based paint that allows the support to show through.', 'Una pittura trasparente a base d’acqua che lascia intravedere il supporto.']
  };
  const artworkTechniques = work => {
    const techniques = artworkInfoValue(work, 'techniques');
    if (techniques === unavailable) return esc(unavailable);
    return esc(techniques);
  };
  const artworkTechniqueDescriptions = work => {
    const techniques = artworkInfoValue(work, 'techniques');
    if (techniques === unavailable) return unavailable;
    const language = window.SITE_I18N?.language === 'it' ? 1 : 0;
    const match = /^(?:Painting,\s*)?(.*?)(?:\s+on\s+.+)?$/i.exec(techniques);
    const names = (match?.[1] || '').split(/\s*\/\s*/).map(name => name.trim()).filter(Boolean);
    const descriptions = names
      .map(name => techniqueDescriptions[name]?.[language])
      .filter(Boolean);
    return descriptions.length ? descriptions.join(' ') : unavailable;
  };
  const classificationDescription = value => {
    if (value === unavailable) return unavailable;
    if (value.includes('One Of A Kind')) {
      return window.SITE_I18N?.language === 'it'
        ? 'Opera originale unica, realizzata come esemplare singolo.'
        : 'A unique original artwork, created as a one-of-a-kind piece.';
    }
    return window.SITE_I18N?.language === 'it'
      ? 'Opera originale realizzata dall’artista.'
      : 'An original artwork created by the artist.';
  };
  const styleDescriptions = {
    Figurative: ['Recognizable subjects and forms provide a point of reference for the viewer.', 'Soggetti e forme riconoscibili offrono un riferimento a chi guarda.'],
    Hyperrealism: ['Highly detailed imagery approaches the clarity and precision of a photograph.', 'Immagini ricche di dettagli si avvicinano alla nitidezza e precisione fotografica.'],
    'Land Art': ['The landscape and natural materials become an integral part of the artistic work.', 'Il paesaggio e i materiali naturali diventano parte integrante dell’opera.'],
    Surrealism: ['Unexpected combinations of images create a dreamlike world beyond ordinary logic.', 'Accostamenti inattesi creano un mondo onirico, oltre la logica quotidiana.']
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
    const url=location.href;
    const classification=artworkInfoValue(work, 'classification');
    const artist=artworkInfoValue(work, 'artist');
    const year=artworkInfoValue(work, 'year');
    const medium=artworkInfoValue(work, 'medium');
    const styles=Array.isArray(work.artworkInfo?.styles) ? work.artworkInfo.styles : [];
    const styleLanguage=window.SITE_I18N?.language==='it'?'it':'en';
    const licensePrice=artworkLicenseValue(work,'price');
    const licenseType=artworkLicenseValue(work,'type');
    const licenseDimensions=artworkLicenseValue(work,'fileDimensions');
    const licenseUsage=artworkLicenseValue(work,'usage');
    const availability=artworkInfoValue(work,'availability');
    const licensePermissions=[
      ['Worldwide use','Uso mondiale','worldwide'],
      ['Multi-support use','Uso su più supporti','multiSupport'],
      ['Any media','Qualsiasi tipo di media','anyMedia'],
      ['Resale rights','Rivendita','reselling'],
      ['Maximum prints','Numero massimo di stampe','maxPrints'],
      ['Products for sale','Prodotti in vendita','productsSale'],
      ['Immediate download','Download immediato','instantDownload'],
      ['Restrictions','Restrizioni','restrictions']
    ];
    const licensePermissionMarkup=licensePermissions.map(([en,it,key])=>`<div><dt>${esc(localized(en,it))}</dt><dd>${esc(artworkLicensePermission(work,key))}</dd></div>`).join('');
    const artistBio=window.SITE_I18N?.language==='it'
      ? Array.isArray(content.site?.aboutBio)?content.site.aboutBio[0]||'':''
      : 'Italian artist Enrico Vucemillo, also known as Vuce, works across contemporary painting, material experimentation and philosophical inquiry.';
    const relatedWorks=(content.works||[])
      .filter(item=>item.id!==work.id&&item.visible!==false)
      .sort((a,b)=>Number(b.category===work.category)-Number(a.category===work.category))
      .slice(0,4);
    const descriptionText=description||`${title} — ${category}${details?`, ${details}`:''}.`;
    container.innerHTML=`<article class="artwork-detail">
      <div class="artwork-detail__main">
        <a class="artwork-back" href="artworks.html">← ${esc(localized('All artworks', 'Tutte le opere'))}</a>
        <p class="panel__eyebrow">${esc(artist)}</p>
        <h1 class="panel__title">${esc(title)} ${year!==unavailable?`<span class="artwork-detail__year">(${esc(year)})</span>`:''}</h1>
        <p class="panel__sub">${esc(medium)}</p>
        <div class="artwork-detail__image"><img src="${esc(image)}" alt="${esc(title)}"><button class="artwork-zoom" type="button" aria-label="${esc(localized('Enlarge artwork', 'Ingrandisci opera'))}">+</button></div>
      </div>
      <aside class="artwork-detail__side">
        <p class="artwork-detail__availability">${esc(availability)}</p>
        <h2>${esc(localized('Image licence details', 'Dettagli licenza immagine'))}</h2>
        <p>${esc(localized('If your usage is not covered by a standard licence, please contact us for a custom licence.', 'Se l’uso richiesto non rientra nella licenza standard, contattaci per una licenza personalizzata.'))}</p>
        <a class="artwork-license-contact" href="index.html#contatti">${esc(localized('Contact us', 'Contattaci'))}</a>
        <dl class="artwork-license-facts">
          <div><dt>${esc(localized('Licence type', 'Tipo di licenza'))}</dt><dd>${esc(licenseType)}</dd></div>
          <div><dt>${esc(localized('Licence price', 'Prezzo licenza'))}</dt><dd>${esc(licensePrice)}</dd></div>
          <div><dt>${esc(localized('Image dimensions', 'Dimensioni immagine'))}</dt><dd>${esc(licenseDimensions)}</dd></div>
          <div><dt>${esc(localized('Usage', 'Utilizzo'))}</dt><dd>${esc(licenseUsage)}</dd></div>
          ${licensePermissionMarkup}
        </dl>
        <button class="artwork-image-bank" type="button" data-share-url="${esc(url)}">${esc(localized('View image', 'Visualizza immagine'))}</button>
        <div class="artwork-detail__actions">
          <button class="artwork-share" type="button" data-share-url="${esc(url)}">${esc(localized('Share artwork', 'Condividi opera'))}</button>
        </div>
      </aside>
    </article>
    <section class="artwork-about" aria-labelledby="artworkAboutTitle">
      <h2 class="artwork-about__title" id="artworkAboutTitle">ABOUT THIS ARTWORK</h2>
      <div class="artwork-about__grid">
        <div class="artwork-about__description">
          <h3 class="artwork-about__label">ARTWORK DESCRIPTION</h3>
          <p>${esc(description || unavailable)}</p>
        </div>
        <dl class="artwork-about__facts">
          <div><dt>ARTIST</dt><dd>${esc(artist)}</dd></div>
          <div><dt>YEAR</dt><dd>${esc(year)}</dd></div>
          <div><dt>MEDIUM</dt><dd>${esc(medium)}</dd></div>
          <div><dt>CLASSIFICATION</dt><dd>${esc(classification)}<p class="artwork-about__fact-description">${esc(classificationDescription(classification))}</p></dd></div>
          <div><dt>TECHNIQUES</dt><dd>${artworkTechniques(work)}<p class="artwork-about__fact-description">${esc(artworkTechniqueDescriptions(work))}</p></dd></div>
          <div><dt>DIMENSIONS</dt><dd>${esc(artworkInfoValue(work, 'dimensions'))}</dd></div>
          <div><dt>FRAMING</dt><dd>${esc(artworkInfoValue(work, 'framing'))}</dd></div>
          <div><dt>AVAILABILITY</dt><dd>${esc(availability)}</dd></div>
        </dl>
      </div>
      <div class="artwork-about__styles">
        <h3>${esc(localized('Classification, techniques & styles', 'Classificazione, tecniche e stili'))}</h3>
        ${styles.length
          ? `<ul>${styles.map(style=>{const name=style[styleLanguage]||style.en||unavailable;const explanation=styleDescriptions[style.en]?.[styleLanguage]||unavailable;return `<li><strong>${esc(name)}</strong><span>${esc(explanation)}</span></li>`;}).join('')}</ul>`
          : `<p>${esc(unavailable)}</p>`}
      </div>
    </section>
    <section class="artwork-artist" aria-labelledby="artworkArtistTitle">
      <h2 id="artworkArtistTitle">${esc(localized('About the artist', 'Informazioni sull’artista'))}</h2>
      <p>${esc(artistBio||unavailable)}</p>
      <a href="about.html">${esc(localized('View artist profile', 'Vai al profilo dell’artista'))} ↗</a>
    </section>
    <section class="artwork-related" aria-labelledby="artworkRelatedTitle">
      <h2 id="artworkRelatedTitle">${esc(localized('More works from Vuce', 'Altre opere di Vuce'))}</h2>
      <div class="artwork-related__grid">
        ${relatedWorks.map(item=>`<a class="artwork-related__card" href="artwork.html?id=${encodeURIComponent(item.id)}">
          ${item.image?`<img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy">`:''}
          <span>${esc(item.title)}</span>
        </a>`).join('')}
      </div>
      <a class="artwork-related__all" href="artworks.html">${esc(localized('View all artworks', 'Tutte le opere'))} ↗</a>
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
    const openImage=()=>{
      const modal=document.querySelector('#lightboxModal');
      const modalImage=document.querySelector('#lightboxImg');
      modalImage.src=imageElement.src;
      modalImage.alt=imageElement.alt;
      modal.classList.add('active');
    };
    container.querySelector('.artwork-zoom').addEventListener('click',openImage);
    const imageBank=container.querySelector('.artwork-image-bank');
    if(imageBank) imageBank.addEventListener('click',openImage);
    imageElement.addEventListener('error',()=>{
      container.querySelector('.artwork-detail__image').classList.add('image-missing');
    });
  }
  window.addEventListener('site-language-change',()=>{
    if(window.CMS_CONTENT) renderArtworkDetail(window.CMS_CONTENT);
  });
  window.CMS_READY=load();
})();