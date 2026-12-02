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
  function card(w, home){
    const description = typeof w.description === 'string' ? w.description.trim() : '';
    return `<article class="work-card" id="${esc(w.id)}" data-category="${esc(w.category)}">
      <div class="work-image-wrapper"><img class="work-image" src="${esc(w.image||'')}" alt="${esc(w.title)}" loading="lazy"><div class="work-fallback"><span>${esc(w.title)}</span></div></div>
      <div class="work-info"><p class="panel__eyebrow">${esc(w.technique||w.category)}</p><h3 class="panel__title">${esc(w.title)}</h3><p class="panel__sub" lang="it">${esc(w.details)}</p>${description ? `<p class="work-desc" lang="it">${esc(description)}</p>` : ''}<div><a class="btn btn--ghost" href="${home?'#contatti':'index.html#contatti'}">Inquire</a></div></div>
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
    }catch(e){ console.warn('CMS: impossibile caricare i contenuti',e); }
  }
  window.CMS_READY=load();
})();