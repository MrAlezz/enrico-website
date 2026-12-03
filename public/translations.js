(function () {
  'use strict';

  const phrasePairs = [
    ['Home', 'Home'],
    ['Artworks', 'Opere'],
    ['All Artworks', 'Tutte le opere'],
    ['Artist Profile', 'Profilo artista'],
    ['Contact', 'Contatti'],
    ['Contact & Info', 'Contatti e info'],
    ['About', 'Profilo'],
    ['Collection', 'Collezione'],
    ['Selected Works', 'Opere selezionate'],
    ['Complete Collection', 'Collezione completa'],
    ['Techniques', 'Tecniche'],
    ['All Works', 'Tutte le opere'],
    ['Get in touch', 'Contattami'],
    ['Search the site...', 'Cerca nel sito...'],
    ['Search site', 'Cerca nel sito'],
    ['Open categories menu', 'Apri il menu categorie'],
    ['Open menu', 'Apri il menu'],
    ['Close menu', 'Chiudi menu'],
    ['Close image', 'Chiudi immagine'],
    ['Previous artwork', 'Opera precedente'],
    ['Next artwork', 'Opera successiva'],
    ['Complete Collection', 'Collezione completa'],
    ['View Artworks', 'Guarda le opere'],
    ['View all artworks', 'Tutte le opere'],
    ['About #ENRICO.', 'Chi sono'],
    ['Inquire', 'Richiedi informazioni'],
    ['View artwork', 'Scopri l’opera'],
    ['Scopri l’opera', 'Scopri l’opera'],
    ['All (76)', 'Tutte (76)'],
    ['All Works', 'Tutte le opere'],
    ['Olio', 'Oil'],
    ['Grafite', 'Graphite'],
    ['Aerografo', 'Airbrush'],
    ['Pigmenti', 'Pigments'],
    ['No artworks found', 'Nessuna opera trovata'],
    ['Artwork not found', 'Opera non trovata'],
    ['Loading artwork…', 'Caricamento opera…'],
    ['Back to all artworks', 'Torna a tutte le opere'],
    ['All artworks', 'Tutte le opere'],
    ['Enlarge artwork', 'Ingrandisci opera'],
    ['Inquire about this work', 'Richiedi informazioni'],
    ['Share artwork', 'Condividi opera'],
    ['Link copied', 'Link copiato'],
    ['Complete Collection', 'Collezione completa'],
    ['Complete Collection', 'Collezione completa'],
    ['Home', 'Home'],
    ['Contact & Info', 'Contatti e info'],
    ['Dashboard Admin', 'Dashboard Admin'],
    ['All Works', 'Tutte le opere'],
    ['Complete Collection', 'Collezione completa'],
    ['Olio (48)', 'Olio (48)'],
    ['Grafite (18)', 'Grafite (18)'],
    ['Aerografo (4)', 'Aerografo (4)'],
    ['Pigmenti (6)', 'Pigmenti (6)'],
    ['Complete Collection', 'Collezione completa'],
    ['Complete Collection', 'Collezione completa'],
    ['No artworks found', 'Nessuna opera trovata'],
    ['Complete Collection', 'Collezione completa'],
    ['Complete Collection', 'Collezione completa'],
    ['Close', 'Chiudi'],
    ['Navigation', 'Navigazione'],
    ['Complete Collection', 'Collezione completa'],
    ['Complete Collection', 'Collezione completa'],
    ['Contact & Info', 'Contatti e info'],
    ['Complete Collection', 'Collezione completa'],
    ['Complete Collection', 'Collezione completa'],
    ['Back to home', 'Torna alla home'],
    ['Complete Collection', 'Collezione completa'],
    ['Complete Collection', 'Collezione completa'],
    ['Complete Collection', 'Collezione completa'],
    ['Complete Collection', 'Collezione completa'],
    ['All Artworks', 'Tutte le opere'],
    ['Complete Collection', 'Collezione completa'],
    ['EGO PHISIS', 'EGO PHISIS'],
    ['Art Portfolio', 'Portfolio artistico'],
    ['Art & Proportion', 'Arte e proporzione'],
    ['Selected Works', 'Opere selezionate'],
    ['Inquire', 'Richiedi informazioni'],
    ['Contact', 'Contatti'],
    ['Direct Email', 'Email diretta'],
    ['Copy', 'Copia'],
    ['Studio', 'Studio'],
    ['By appointment only', 'Solo su appuntamento'],
    ['Name / Organization', 'Nome / Organizzazione'],
    ['Your name', 'Il tuo nome'],
    ['Email Address', 'Indirizzo email'],
    ['your-email@example.com', 'tua-email@esempio.it'],
    ['Message', 'Messaggio'],
    ['Describe your request or inquiry...', 'Descrivi la tua richiesta...'],
    ['Send Message', 'Invia messaggio'],
    ['Back to top', 'Torna su'],
    ['All Artworks', 'Tutte le opere'],
    ['Complete Collection', 'Collezione completa'],
    ['No artworks found', 'Nessuna opera trovata'],
    ['Biography', 'Biografia'],
    ['Philosophy', 'Filosofia'],
    ['Method', 'Metodo'],
    ['Technique', 'Tecnica'],
    ['Works', 'Opere'],
    ['Timeline', 'Cronologia'],
    ['Exhibitions', 'Mostre'],
    ['Critics', 'Critica'],
    ['Interview', 'Intervista'],
    ['On this page', 'In questa pagina'],
    ['Interested in the work?', 'Ti interessa un’opera?'],
    ['View artwork', 'Scopri l’opera'],
    ['Born', 'Nato a'],
    ['Also known as', 'Conosciuto anche come'],
    ['Training', 'Formazione'],
    ['Location', 'Luoghi'],
    ['Focus', 'Ricerca'],
    ['Inspiration', 'Riferimenti'],
    ['Materials and techniques', 'Materiali e tecniche'],
    ['Material or technique', 'Materiale o tecnica'],
    ['Expressive function', 'Funzione espressiva'],
    ['Oil', 'Olio'],
    ['Acrylic', 'Acrilico'],
    ['Graphite', 'Grafite'],
    ['Charcoal', 'Carbone'],
    ['Pigments', 'Pigmenti'],
    ['Lacquer', 'Lacca'],
    ['Depth and chromatic layering', 'Profondità e stratificazione cromatica'],
    ['Fields of colour and overlays', 'Campiture e sovrapposizioni'],
    ['Line, structure and drawing', 'Segno, struttura e disegno'],
    ['Initial trace and image construction', 'Traccia iniziale e costruzione dell’immagine'],
    ['Intensity and material quality', 'Intensità e qualità materica'],
    ['Surface, brilliance and finish', 'Superficie, brillantezza e finitura'],
    ['View artwork', 'Scopri l’opera'],
    ['Inquire', 'Richiedi informazioni'],
    ['The precision is a form of beauty.', 'La precisione è una forma di bellezza.'],
    ['For information regarding available artworks, acquisitions, collaborations, or exhibitions, send a message or use the contact details below.', 'Per informazioni sulle opere disponibili, acquisizioni, collaborazioni o mostre, scrivimi o usa i recapiti qui sotto.'],
    ['Email address copied!', 'Indirizzo email copiato!'],
    ['Opening your email app...', 'Apertura del programma email...'],
    ['Email: ', 'Email: '],
    ['Search', 'Cerca'],
    ['Artwork', 'Opera'],
    ['Profile', 'Profilo'],
    ['Section', 'Sezione'],
    ['No results found', 'Nessun risultato'],
    ['More results available — refine your search.', 'Ci sono altri risultati: affina la ricerca.'],
    ['Search results', 'Risultati della ricerca'],
    ['The', 'Il'],
    ['on', 'su']
  ];

  const words = new Map();
  phrasePairs.forEach(([english, italian]) => {
    words.set(english, { en: english, it: italian });
    words.set(italian, { en: english, it: italian });
  });

  const aboutEnglish = {
    biography: `<p>To understand Vucemillo's work, it helps to consider three strands together: his architectural education, his painting practice, and his reflections on the relationship between individual experience and collective reality.</p>
<h3>Artistic beginnings and education</h3>
<p>Enrico Vucemillo's path has its roots in a family environment shaped by sculpture. His artistic education began in the family sculpture studio, where he encountered materials, hands-on techniques and the making of artworks from an early age.</p>
<p>This early experience helps explain a quality that remains present in his more recent work: painting is not simply the application of colour to a surface, but a physical and visual construction.</p>
<p>His personal biography also recalls his bond with his grandfather Lodovico, with whom he first worked with clay and explored the shaping of materials.</p>
<p>His artistic sensibility also developed through the study of classical artists, visits to museums and an interest in the experimentation that marked Italian art in the 1970s. Important references in his development include:</p>
<ul><li>Luciano Fabro</li><li>Jannis Kounellis</li><li>Mario Merz</li><li>Giulio Paolini</li><li>Michelangelo Pistoletto</li></ul>
<p>These artists belong to a generation that challenged the traditional boundaries between painting and sculpture, introducing new materials, forms of expression and relationships between art and reality.</p>
<p>Vucemillo later chose to study architecture, broadening his education and bringing a design perspective into his artistic sensibility. Architecture gave him tools to understand:</p>
<ul><li>the structure of space;</li><li>the relationship between form and function;</li><li>the balance of proportions;</li><li>the composition of surfaces;</li><li>the relationship between different materials;</li><li>the distance between a design and its final outcome.</li></ul>
<p>This education offers one way into his painting: even when an image appears free, abstract and spontaneous, its composition retains a structural dimension.</p>
<h3>Professional experience in Germany and Italy</h3>
<p>After graduating, Vucemillo began his professional career in Germany. He also worked in Munich with architecture and design professionals, including R. Segers and Herbert Schultes' studio, where aesthetics, function, research and innovation were closely connected. This exchange with different design methods enriched his creative approach.</p>
<p>Later, in Italy, he contributed to teaching activities and drawing courses at IUAV University of Venice, including through his professional work with architect Paolo Piva.</p>
<p>His practice therefore extends beyond painting in a narrow sense to include drawing, design, formal research and experimentation. These experiences are connected: architecture is not a separate chapter, but one of the forces shaping his artistic language. The ability to design and organize a visual structure can be seen in the arrangement of painted elements, the construction of surfaces and the relationship between positive and negative space.</p>`,
    philosophy: `<blockquote>Precision is a form of beauty.</blockquote>
<p>Enrico Vucemillo is a visual artist whose research sits at the intersection of geometric rigour, ontological philosophy and formal essentialism.</p>
<p>Through a considered use of graphite, oil and mixed media on different supports, Vucemillo creates spaces for visual contemplation in which each proportion responds to a structural and aesthetic necessity.</p>
<h3>The philosophy behind the painting</h3>
<p>One of the most distinctive aspects of Vucemillo's work is the philosophical reflection that accompanies his visual research. This is not simply a matter of giving works philosophical titles: it concerns how he interprets experience, memory and the transformation of images.</p>
<p>The Italian philosopher <strong>Emanuele Severino</strong> is an important reference for understanding this aspect. He developed a radical account of being and nothingness, challenging the traditional idea that things come from nothing and return to nothing. In his thought, becoming has a particular philosophical meaning: what appears and disappears in our experience cannot simply be understood as a passage from being to non-being.</p>
<p>This complex reflection helps identify themes that recur in Vucemillo's titles and artistic research:</p>
<ul><li>the relationship between what we see and what we remember;</li><li>the persistence of experience in consciousness;</li><li>the transformation of images over time;</li><li>the relationship between reality and representation;</li><li>the difference between immediate perception and memory;</li><li>the symbolic meaning of images.</li></ul>
<p>Painting thus becomes a way to question reality rather than simply describe it. An image is no longer only something to look at: it carries a history, a perception, a transformation and layers of meaning. This makes the works that explicitly refer to Severino particularly significant.</p>
<p>His painting does not necessarily seek to reproduce the visible world, but to interpret how the world is perceived, remembered and transformed by consciousness. To understand the works, it is useful to consider not only their colour and appearance, but also the process that produced them and the meanings they may hold.</p>`,
    method: `<h3>Deconstructing the image: the heart of the practice</h3>
<p>Vucemillo's creative process can be described through one central idea: <strong>the deconstruction of the image</strong>. It often begins with a personal experience, a memory or a sensation that gives rise to an initial mental image. This is first explored through drawing, sometimes in charcoal, and then transformed. The artist works on the initial image through:</p>
<ul><li>breaking forms apart;</li><li>layering elements;</li><li>fragmenting images;</li><li>altering relationships between colours;</li><li>building up materials in layers;</li><li>adding marks and traces;</li><li>changing the original structure.</li></ul>
<p>The result is neither a simple geometric abstraction nor a traditional figurative image. It is a composition in which recognizable elements can coexist with forms that seem to belong to a different dimension. The research focuses on the transformation of visual experience.</p>
<p>A memory, for example, is not kept in the mind like a perfectly unchanged photograph: over time, some details fade, others emerge, it overlaps with later experiences and changes meaning. Painting can give form to this process. In this sense, Vucemillo's works can be read as <strong>maps of memory</strong>: surfaces on which different moments in time coexist.</p>
<p>Fragmentation does not necessarily mean a loss of balance. It can instead be an attempt to find a new harmony among elements that initially seem dissonant. This reading is consistent with the critical text accompanying SIMUL at Galleria Spazio 6 in Verona.</p>`,
    technique: `<h3>Painting as a language: colour, material and technique</h3>
<p>Technically, Vucemillo works with a layered visual language in which traditional materials meet contemporary experimentation. Documented materials and techniques in his work include:</p>`,
    works: `<h3>Selected works and their meanings</h3>
<p>The CAM (Catalogo Arte Moderna) documents several works from the cycle dedicated to Emanuele Severino, offering a clearer view of the direction of Vucemillo's research.</p>`,
    simul: `<h3>The SIMUL project and Galleria Spazio 6 in Verona</h3>
<p>An important moment in Vucemillo's exhibition history is <strong>SIMUL</strong>, presented in March 2023 at Galleria Spazio 6 in Verona and accompanied by a critical text by Professor Gianluigi Guarneri.</p>
<p>The title has a particular resonance: it suggests arriving together, sharing a condition and seeking connection. The critical text highlights a defining quality of Vucemillo's painting: the ability to build an image from fragments, dissonances, tonal layers and echoes of memory. His research is situated between a cultivated abstraction and a transformed figurative language.</p>
<p>A central idea is <strong>simultaneity</strong>. A work does not necessarily depict a single instant; it can hold different temporalities, perceptions and suggestions at once. The painted surface becomes a space in which distinct experiences coexist.</p>
<p>SIMUL can also be understood another way: a work is not an object completed solely by the artist's intention, but becomes complete through its encounter with the viewer. The viewer is invited to piece together the fragments and find a personal relationship with the images.</p>
<p>Galleria Spazio 6 in Verona is an exhibition space devoted to painting, sculpture and photography, with a programme featuring Italian and international artists.</p>`,
    exhibitions: `<p>Vucemillo's career includes experiences in Italy and abroad, documented in available artist profiles and in the CAM (Catalogo Arte Moderna).</p>`,
    critics: `<p>Names cited in critical references to his biography include Aglani, Guarneri, Reiss and Sgarbi. Their presence in a list of references does not mean that each person directly reviewed or assessed every work.</p>
<p>Among the documented contributions, the text by <strong>Gianluigi Guarneri</strong> for SIMUL is a concrete reference. It highlights Vucemillo's work with simultaneity, layers and the relationships between visual fragments.</p>
<p>His public profile is also shaped by contributions to publications and reference books on contemporary art, as well as his digital presence on ArtMajeur. Under the name Vuce, his profile brings together selected works, biographical information and professional references, including selections for art publications and catalogues and a link to Agora Gallery in New York.</p>`,
    interview: `<h3>Rai Alto Adige: the meaning of error</h3>
<p>On 20 October 2025, Rai Alto Adige dedicated an episode of <em>Percorsi Creativi</em>, titled <strong>Errore</strong> (Error), to Enrico Vucemillo. The interview offers a more personal view of his artistic research.</p>
<p>Error is considered both philosophically and practically. In traditional painting, it is often something to correct: an inaccuracy, a departure from the original plan or a technical difficulty. In contemporary artistic research, however, it can become a creative possibility.</p>
<p>An unexpected mark can suggest a new direction. A form that differs from the original intention can lead to a more compelling composition. An unforeseen layer can open expressive possibilities that were not anticipated.</p>
<p>This idea is directly connected to the deconstruction of the image. If the artist begins with an inner perception and gradually transforms it, each stage can introduce something new. The final work is not necessarily a faithful execution of an initial plan; it is the outcome of a process of inquiry, in which error becomes part of the creative method.</p>
<p>This challenges the idea of the artist as someone who simply executes an image already fixed in the mind. The work emerges through a dialogue between intention, material, chance and transformation.</p>
<p>The full interview is available on RaiPlay Sound.</p>`,
    press: `<p>Sources and further reading for discovering Enrico Vucemillo and his work.</p>`
  };

  const categories = {
    olio: { en: 'Oil', it: 'Olio' },
    grafite: { en: 'Graphite', it: 'Grafite' },
    aerografo: { en: 'Airbrush', it: 'Aerografo' },
    pigmenti: { en: 'Pigments', it: 'Pigmenti' },
    altro: { en: 'Other', it: 'Altro' }
  };

  function getLanguage() {
    try {
      return localStorage.getItem('enrico-language') || 'en';
    } catch (error) {
      console.warn('Unable to read the saved language preference', error);
      return 'en';
    }
  }

  let language = getLanguage() === 'it' ? 'it' : 'en';

  function text(english, italian) {
    return language === 'it' ? italian : english;
  }

  function category(key, fallback) {
    const item = categories[key];
    if (item) return item[language];
    const phrase = words.get(fallback);
    return phrase ? phrase[language] : fallback || '';
  }

  function translateTextNode(node) {
    if (!node.__siteOriginalText) node.__siteOriginalText = node.nodeValue;
    const original = node.__siteOriginalText;
    const value = original.trim().replace(/\s+/g, ' ');
    const pair = words.get(value);
    if (!pair) return;
    const leading = original.match(/^\s*/)[0];
    const trailing = original.match(/\s*$/)[0];
    node.nodeValue = `${leading}${pair[language]}${trailing}`;
  }

  function apply() {
    document.documentElement.lang = language;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);

    document.querySelectorAll('[placeholder], [aria-label], [title]').forEach(element => {
      ['placeholder', 'aria-label', 'title'].forEach(attribute => {
        if (!element.hasAttribute(attribute)) return;
        const key = `__siteOriginal_${attribute}`;
        if (!element[key]) element[key] = element.getAttribute(attribute);
        const pair = words.get(element[key]);
        if (pair) element.setAttribute(attribute, pair[language]);
      });
    });

    document.querySelectorAll('#languageToggle').forEach(button => {
      button.textContent = language === 'en' ? 'IT' : 'EN';
      button.setAttribute('aria-label', text('Switch to Italian', 'Passa all’inglese'));
      button.setAttribute('title', text('Switch to Italian', 'Passa all’inglese'));
    });
    document.dispatchEvent(new CustomEvent('site-language-applied', { detail: { language } }));
  }

  function applyAbout(content) {
    if (!document.querySelector('.about__bio') || !content) return;
    const bio = document.querySelector('.about__bio');
    const bioEnglish = [
      'Enrico Vucemillo, also known in the art world as Vuce, is an Italian artist working in contemporary painting, whose research moves between abstraction, figuration, material experimentation and philosophical reflection.',
      'Born in Padua, he developed his education between Italy and Germany, bringing together architecture, drawing, design and visual art. His work is also closely connected to Merano, where he developed an important part of his artistic practice.',
      'His work is distinguished by the use of varied materials, layered surfaces and a creative process often rooted in memory and personal experience. The initial image is not simply reproduced: it is broken down, altered, reworked and transformed into a new visual reality.'
    ];
    const italianBio = content.site && Array.isArray(content.site.aboutBio) ? content.site.aboutBio : [];
    const bioContent = language === 'en' ? bioEnglish : italianBio;
    if (bioContent.length) bio.innerHTML = bioContent.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('');

    (content.aboutSections || []).forEach(sectionData => {
      const section = document.getElementById(sectionData.id);
      if (!section) return;
      const heading = section.querySelector('.page-section__title');
      if (heading) heading.textContent = language === 'en'
        ? (sectionData.title || sectionData.id)
        : sectionData.title;
      const prose = section.querySelector('.prose');
      if (!prose || !sectionData.html) return;
      prose.innerHTML = language === 'en'
        ? (aboutEnglish[sectionData.id] || sectionData.html)
        : sectionData.html;
    });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('#languageToggle').forEach(button => {
      button.addEventListener('click', () => {
        language = language === 'en' ? 'it' : 'en';
        try {
          localStorage.setItem('enrico-language', language);
        } catch (error) {
          console.warn('Unable to save the language preference', error);
        }
        apply();
        if (window.CMS_CONTENT) applyAbout(window.CMS_CONTENT);
        document.dispatchEvent(new CustomEvent('site-language-change', { detail: { language } }));
      });
    });
    apply();
    if (window.CMS_CONTENT) applyAbout(window.CMS_CONTENT);
  });

  window.SITE_I18N = {
    get language() { return language; },
    text,
    category,
    apply,
    applyAbout
  };
})();
