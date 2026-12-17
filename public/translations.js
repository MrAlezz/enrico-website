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
    ['All', 'Tutte'],
    ['Get in touch', 'Contattami'],
    ['Search the site...', 'Cerca nel sito...'],
    ['Search site', 'Cerca nel sito'],
    ['Open categories menu', 'Apri il menu categorie'],
    ['Open menu', 'Apri il menu'],
    ['Close menu', 'Chiudi menu'],
    ['Close image', 'Chiudi immagine'],
    ['Artwork image', 'Immagine dell’opera'],
    ['Go to artwork', 'Vai all’opera'],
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
    ['I agree that the information in this message may be used to respond to my inquiry.', 'Acconsento che le informazioni contenute nel messaggio siano usate per rispondere alla mia richiesta.'],
    ['This form opens your email app. Your message is sent only after you confirm it there.', 'Questo modulo apre il tuo programma email. Il messaggio viene inviato solo dopo la tua conferma.'],
    ['Your email draft is ready; send it from your email app.', 'La bozza è pronta; inviala dal tuo programma email.'],
    ['Back to top', 'Torna su'],
    ['All Artworks', 'Tutte le opere'],
    ['Complete Collection', 'Collezione completa'],
    ['No artworks found', 'Nessuna opera trovata'],
    ['Biography', 'Biografia'],
    ['Philosophy', 'Filosofia'],
    ['Method', 'Metodo'],
    ['Technique', 'Tecnica'],
    ['Works', 'Opere'],
    ['Artist Statement', 'Dichiarazione artistica'],
    ['La ricerca di Enrico Vucemillo prende avvio da un ricordo, una percezione o un’immagine interiore. Attraverso disegno, pittura e stratificazione dei materiali, quell’immagine viene scomposta e ricostruita, facendo convivere frammenti e tempi diversi.', 'Enrico Vucemillo’s research begins with a memory, a perception or an inner image. Through drawing, painting and layered materials, that image is broken down and rebuilt, bringing fragments and different moments together.'],
    ['Il lavoro indaga il rapporto tra memoria, realtà e permanenza dell’esperienza. Il dialogo con Emanuele Severino e Martin Heidegger attraversa opere in cui immagine, materia e segno rendono visibile il processo del ricordare e del trasformare.', 'His work explores the relationship between memory, reality and the persistence of experience. A dialogue with Emanuele Severino and Martin Heidegger informs works in which image, material and mark make the processes of remembering and transformation visible.'],
    ['Year not recorded', 'Anno non indicato'],
    ['Selected exhibitions', 'Mostre selezionate'],
    ['Awards & publications', 'Premi e pubblicazioni'],
    ['Awards and selections', 'Premi e selezioni'],
    ['Publications and editorial selections', 'Pubblicazioni e selezioni editoriali'],
    ['Professional profile references', 'Riferimenti professionali di profilo'],
    ['Mostra collettiva di design e disegno.', 'Collective design and drawing exhibition.'],
    ['Esposizione d’arte; sede non indicata nei materiali.', 'Art exhibition; venue not specified in the available materials.'],
    ['Workshop artistico e sessione di disegno con la TUM.', 'Art workshop and drawing session with TUM.'],
    ['Esposizione di opere.', 'Exhibition of artworks.'],
    ['Esposizione.', 'Exhibition.'],
    ['Partecipazione alla fiera; opera selezionata.', 'Fair participation; selected work.'],
    ['Esposizione internazionale a cura di M. G. Todaro.', 'International exhibition curated by M. G. Todaro.'],
    ['Mostra personale, agosto.', 'Solo exhibition, August.'],
    ['Mostra d’arte, 9–10 settembre.', 'Art exhibition, 9–10 September.'],
    ['Mostra collettiva.', 'Group exhibition.'],
    ['Inviti: Biennale Arte Firenze, mostra collettiva in Luxembourg e artMUC München.', 'Invitations: Biennale Arte Firenze, a group exhibition in Luxembourg and artMUC Munich.'],
    ['Voce riportata nel curriculum.', 'Entry listed in the CV.'],
    ['Primo premio, Trapani.', 'First prize, Trapani.'],
    ['Primo premio, Italia.', 'First prize, Italy.'],
    ['Selezione, Edimburgo, Regno Unito.', 'Selection, Edinburgh, United Kingdom.'],
    ['Opera selezionata.', 'Selected work.'],
    ['Opera selezionata per la pubblicazione.', 'Work selected for publication.'],
    ['Opera selezionata; Torino.', 'Selected work; Turin.'],
    ['Artista selezionato.', 'Selected artist.'],
    ['Voci editoriali segnalate per il 2023, 2024 e 2025.', 'Editorial entries listed for 2023, 2024 and 2025.'],
    ['Pubblicazione indicata nel curriculum.', 'Publication listed in the CV.'],
    ['Profilo digitale indicato nel curriculum; non è una mostra.', 'Digital profile listed in the CV; it is not an exhibition.'],
    ['Awards and publications', 'Premi e pubblicazioni'],
    ['Premi, selezioni editoriali e riferimenti professionali sono distinti dalle partecipazioni espositive, con anno e ruolo ove disponibili.', 'Awards, editorial selections and professional profile references are separated from exhibitions, with dates and roles included where available.'],
    ['Timeline', 'Cronologia'],
    ['Exhibitions', 'Mostre'],
    ['Critics', 'Critica'],
    ['Interview', 'Intervista'],
    ['Il ricordo degli eterni', 'The memory of the eternal'],
    ['Opera del ciclo dedicato a Emanuele Severino.', 'Work from the cycle dedicated to Emanuele Severino.'],
    ['Rai Alto Adige — Percorsi Creativi', 'Rai Alto Adige — Percorsi Creativi'],
    ['Intervista trasmessa il 20 ottobre 2025.', 'Interview broadcast on 20 October 2025.'],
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
    ['Navigation', 'Navigazione'],
    ['Sections', 'Sezioni'],
    ['Main', 'Principale'],
    ['Close image', 'Chiudi immagine'],
    ['Close menu', 'Chiudi menu'],
    ['All Works', 'Tutte le opere'],
    ['All (76)', 'Tutte (76)'],
    ['Continue reading', 'Continua a leggere'],
    ['Show more', 'Mostra altro'],
    ['Show less', 'Mostra meno'],
    ['Inquiry from ', 'Richiesta da '],
    ['Olio su Tela — 56 x 30 cm', 'Oil on canvas — 56 × 30 cm'],
    ['La sua produzione si distingue per l’utilizzo di materiali differenti, per la stratificazione delle superfici e per un processo creativo che parte spesso dalla memoria e dall’esperienza personale.', 'His work is distinguished by its use of varied materials, layered surfaces and a creative process often rooted in memory and personal experience.'],
    ['La superficie tradizionale della pittura.', 'The traditional surface of painting.'],
    ['La consistenza fisica del supporto.', 'The physical substance of the support.'],
    ['La luminosità dei materiali.', 'The luminosity of the materials.'],
    ['La profondità visiva delle stratificazioni.', 'The visual depth of layered surfaces.'],
    ['La presenza del segno grafico.', 'The presence of the drawn mark.'],
    ['Questa combinazione contribuisce a rendere le opere differenti da una semplice pittura realizzata con una tecnica unica.', 'This combination makes the works more than paintings made with a single technique.'],
    ['Il risultato è una superficie che può essere osservata sia come composizione cromatica sia come costruzione materica.', 'The result is a surface that can be viewed both as a colour composition and as a material construction.'],
    ['Il colore', 'Colour'],
    ['Il colore costituisce uno degli strumenti principali della sua ricerca.', 'Colour is one of the central tools in his research.'],
    ['Non sembra essere utilizzato soltanto per definire forme o creare effetti decorativi, ma per costruire rapporti visivi e trasmettere sensazioni.', 'It is used not only to define forms or create decorative effects, but also to build visual relationships and convey sensations.'],
    ['Le tonalità possono assumere un ruolo autonomo, creando tensioni e armonie che non dipendono necessariamente dalla presenza di soggetti riconoscibili.', 'Tones can take on an independent role, creating tensions and harmonies that do not necessarily depend on recognizable subjects.'],
    ['Le quattro opere sono documentate con dimensioni di 150 × 156 centimetri e con l’impiego di tela, acciaio, pigmenti, olio, acrilico e grafite.', 'The four works are documented at 150 × 156 centimetres and use canvas, steel, pigments, oil, acrylic and graphite.'],
    ['CAM', 'CAM'],
    ['La scelta di formati importanti è significativa: queste opere non sono semplicemente piccoli esercizi grafici, ma composizioni che richiedono uno spazio di osservazione adeguato.', 'The large formats are significant: these are not small drawing studies, but compositions that call for room to be viewed.'],
    ['La loro lettura può cambiare in funzione della distanza: da lontano prevale l’equilibrio generale, mentre da vicino diventano maggiormente visibili le singole tracce e le sovrapposizioni.', 'The way they are read can change with viewing distance: from afar, the overall balance comes forward; up close, individual marks and layers become more visible.'],
    ['Il percorso di Enrico Vucemillo ha radici familiari nell’ambiente della scultura.', 'Enrico Vucemillo’s path has roots in a family environment shaped by sculpture.'],
    ['La sua formazione artistica comincia infatti nell’atelier di scultura della famiglia, un contesto nel quale entra in contatto fin da giovane con la materia, le tecniche manuali e la costruzione dell’opera.', 'His artistic education began in the family sculpture studio, where he encountered materials, hands-on techniques and the making of artworks from an early age.'],
    ['Questa esperienza iniziale è importante perché permette di comprendere una caratteristica che rimane presente anche nella sua produzione più recente: la pittura non è considerata esclusivamente come applicazione del colore su una superficie, ma come ricostruzione fisica e visiva.', 'This early experience helps explain a quality that remains present in his more recent work: painting is not simply the application of colour to a surface, but a physical and visual construction.'],
    ['Nella sua biografia personale racconta anche il rapporto con il nonno Lodovico, al quale era legato attraverso le prime esperienze con l’argilla e la lavorazione della materia.', 'His personal biography also recalls his bond with his grandfather Lodovico, with whom he first worked with clay and explored the shaping of materials.'],
    ['La sua sensibilità artistica si sviluppa inoltre attraverso lo studio degli autori classici, la frequentazione di workshop e l’interesse per le sperimentazioni artistiche che hanno caratterizzato gli anni Settanta in Italia.', 'His artistic sensibility also developed through the study of classical artists, workshops and an interest in the experimentation that marked Italian art in the 1970s.'],
    ['Un aspetto particolarmente interessante è il rapporto tra la sua pittura e la filosofia.', 'A particularly compelling aspect is the relationship between his painting and philosophy.'],
    ['Alcuni suoi lavori fanno esplicito riferimento al pensiero di Emanuele Severino e Martin Heidegger, affrontando questioni come il tempo, l’essere, il divenire, la memoria e il significato del mito.', 'Some of his works explicitly refer to the thought of Emanuele Severino and Martin Heidegger, exploring time, being, becoming, memory and the meaning of myth.'],
    ['Per comprendere Vucemillo è quindi utile considerare contemporaneamente tre aspetti: la sua formazione universitaria, la sua ricerca artistica e pittorica e la sua riflessione sul rapporto tra esperienza individuale e realtà collettiva.', 'To understand Vucemillo, it helps to consider three strands together: his university education, his artistic and painting practice, and his reflections on the relationship between individual experience and collective reality.'],
    ['Materiale o tecnica', 'Material or technique'],
    ['Funzione espressiva', 'Expressive function'],
    ['Profondità e stratificazione cromatica', 'Depth and chromatic layering'],
    ['Campiture e sovrapposizioni', 'Fields of colour and overlays'],
    ['Segno, struttura e disegno', 'Line, structure and drawing'],
    ['Traccia iniziale e costruzione dell’immagine', 'Initial trace and image construction'],
    ['Intensità e qualità materica', 'Intensity and material quality'],
    ['Superficie, brillantezza e finitura', 'Surface, brilliance and finish'],
    ['Rai Alto Adige: il significato dell’errore', 'Rai Alto Adige: the meaning of error'],
    ['Un aspetto da approfondire riguarda il modo in cui Vucemillo viene presentato e valutato dalla critica.', 'One area to explore is how Vucemillo is presented and assessed by critics.'],
    ['Tra i nomi riportati nei riferimenti critici della sua biografia figurano:', 'Names cited in critical references to his biography include:'],
    ['Tra i contributi documentabili, il testo di Gianluigi Guarneri per SIMUL rappresenta un riferimento concreto.', 'Among the documented contributions, the text by Gianluigi Guarneri for SIMUL is a concrete reference.'],
    ['La sua lettura sottolinea la capacità di Vucemillo di lavorare sulla simultaneità delle immagini, sulle stratificazioni e sulla relazione tra frammenti visivi.', 'His reading highlights Vucemillo’s work with simultaneity, layers and the relationships between visual fragments.'],
    ['Anche la partecipazione a pubblicazioni e repertori dedicati all’arte contemporanea costituisce un elemento da considerare.', 'His contributions to publications and reference books on contemporary art are also part of his profile.'],
    ['Nel profilo ArtMajeur vengono segnalate, tra le altre cose, selezioni per pubblicazioni e cataloghi artistici, nonché una presenza alla Agora Gallery di New York.', 'The ArtMajeur profile also notes selections for art publications and catalogues, as well as a presence at Agora Gallery in New York.'],
    ['Questi elementi contribuiscono alla costruzione della sua identità pubblica di artista, anche se devono essere valutati distinguendo tra visibilità, riconoscimento critico e consacrazione istituzionale.', 'These elements contribute to his public identity as an artist, while calling for a distinction between visibility, critical recognition and institutional recognition.'],
    ['Galleria Spazio 6, con testo critico del professor Gianluigi Guarneri.', 'Galleria Spazio 6, with a critical text by Professor Gianluigi Guarneri.'],
    ['Esposizione presso la Galleria Via Margutta.', 'Exhibition at Galleria Via Margutta.'],
    ['Partecipazione alla fiera internazionale ArtExpo Paris.', 'Participation in the international ArtExpo Paris fair.'],
    ['Partecipazione segnalata dal profilo del Catalogo Arte Moderna.', 'Participation noted in the Catalogo Arte Moderna profile.'],
    ['Riferimenti alla Agora Gallery di New York nei profili del Catalogo Arte Moderna e di ArtMajeur.', 'References to Agora Gallery in New York appear in the Catalogo Arte Moderna and ArtMajeur profiles.'],
    ['Esposizione collettiva di design e disegno.', 'Group exhibition of design and drawing.'],
    ['Esposizione d’arte.', 'Art exhibition.'],
    ['Workshop artistico e disegno.', 'Art workshop and drawing.'],
    ['Esposizioni e presentazioni.', 'Exhibitions and presentations.'],
    ['Progetto espositivo.', 'Exhibition project.'],
    ['Esposizione.', 'Exhibition.'],
    ['Partecipazione alla fiera.', 'Participation in the fair.'],
    ['Selezioni editoriali e partecipazioni artistiche', 'Editorial selections and artistic participation'],
    ['Realizza ', 'Creates '],
    ['Mostra con testo critico di Gianluigi Guarneri (marzo). Realizza ', 'Exhibition with a critical text by Gianluigi Guarneri (March). Creates '],
    ['Ciclo E. Severino', 'E. Severino cycle'],
    ['Iniziative espositive in Italia', 'Exhibitions in Italy'],
    ['Brescia, Castello e Arezzo (febbraio-marzo). Il 20 ottobre intervista a Rai Alto Adige, ', 'Brescia, Castello and Arezzo (February–March). On 20 October, an interview on Rai Alto Adige, '],
    ['Per informazioni riguardo opere disponibili, acquisizioni, collaborazioni o mostre, scrivimi o usa i recapiti qui sotto.', 'For information about available artworks, acquisitions, collaborations or exhibitions, send a message or use the contact details below.'],
    ['Per informazioni riguardo opere disponibili, acquisizioni, collaborazioni o mostre, invia un messaggio o usa i recapiti qui sotto.', 'For information about available artworks, acquisitions, collaborations or exhibitions, send a message or use the contact details below.'],
    ['Atelier di scultura, laurea in Architettura', 'Sculpture studio, degree in Architecture'],
    ['Italia — Padova, Merano', 'Italy — Padua, Merano'],
    ['Pittura, grafite, ricerca filosofica', 'Painting, graphite, philosophical research'],
    ['Emanuele Severino, Martin Heidegger', 'Emanuele Severino, Martin Heidegger'],
    ['Emanuele Severino, Martin Heidegger', 'Emanuele Severino, Martin Heidegger'],
    ['Esposizione collettiva di design e disegno.', 'Group exhibition of design and drawing.'],
    ['Esposizione d’arte.', 'Art exhibition.'],
    ['Esposizioni e presentazioni.', 'Exhibitions and presentations.'],
    ['Progetto espositivo.', 'Exhibition project.'],
    ['Partecipazione alla fiera.', 'Participation in the fair.'],
    ['La superficie tradizionale della pittura.', 'The traditional surface of painting.'],
    ['La consistenza fisica del supporto.', 'The physical substance of the support.'],
    ['La luminosità dei materiali.', 'The luminosity of the materials.'],
    ['La profondità visiva delle stratificazioni.', 'The visual depth of layered surfaces.'],
    ['La presenza del segno grafico.', 'The presence of the drawn mark.'],
    ['Per comprendere Vucemillo è quindi utile considerare contemporaneamente tre aspetti: la sua formazione universitaria, la sua ricerca artistica e pittorica e la sua riflessione sul rapporto tra esperienza individuale e realtà collettiva.', 'To understand Vucemillo, it helps to consider three strands together: his university education, his artistic and painting practice, and his reflections on the relationship between individual experience and collective reality.'],
    ['Una delle opere più utili per comprendere il rapporto tra pittura e filosofia. Il riferimento al mito e al pensiero di Severino suggerisce una riflessione sulle origini, sull’essere e sul modo in cui l’uomo costruisce le proprie rappresentazioni del mondo. Il titolo richiama una dimensione originaria: il mito come forma attraverso la quale l’essere umano cerca di dare significato alla realtà. La composizione materica e la frammentazione dell’immagine possono essere lette come una traduzione visiva di questa ricerca.', 'One of the works that best reveals the relationship between painting and philosophy. Its references to myth and Severino suggest a reflection on origins, being and the ways people construct their representations of the world. The title points to an origin: myth as a way for humanity to make sense of reality. The material composition and fragmented image can be read as a visual translation of this inquiry.'],
    ['Quest’opera presenta un titolo particolarmente forte. Lo squartamento suggerisce una separazione, una rottura, una scomposizione di qualcosa che precedentemente appariva unitario. È possibile interpretarlo come il tentativo di analizzare il mito nelle sue componenti, mettendo in evidenza le tensioni che lo costituiscono. Il concetto è vicino al procedimento pittorico di Vucemillo: partire da una struttura e trasformarla attraverso la frammentazione.', 'This work has a striking title. The idea of tearing apart suggests separation, rupture and the breaking down of something that once appeared unified. It can be read as an attempt to analyse myth and reveal its constituent tensions. The idea is close to Vucemillo’s painting process: starting from a structure and transforming it through fragmentation.'],
    ['Il termine greco Archè indica il principio, l’origine o il fondamento; nella filosofia presocratica rappresenta la ricerca di ciò da cui tutto deriva o del principio che organizza la realtà. Il titolo inserisce l’opera in una dimensione di ricerca che va oltre il dato visivo: la pittura può essere letta come un’indagine sull’origine delle forme, sulla loro trasformazione e sulla possibilità di ricondurre la molteplicità a un principio compositivo.', 'The Greek word Archè means principle, origin or foundation. In pre-Socratic philosophy, it refers to the search for what everything derives from, or for the principle that organizes reality. The title places the work in an inquiry that goes beyond the visible: painting becomes a way to explore the origins of forms, their transformation and the possibility of finding a compositional principle within multiplicity.'],
    ['L’opera mette in relazione due concetti molto importanti: memoria ed eternità. Il ricordo è normalmente associato al passato, a qualcosa che non è più presente nella sua forma originaria; l’eternità introduce invece una dimensione che supera il tempo ordinario. Il riferimento a Severino permette di leggere il titolo come una riflessione sulla permanenza dell’essere e sul rapporto tra ciò che appare e ciò che scompare nella nostra esperienza quotidiana.', 'The work brings together two important ideas: memory and eternity. Memory is usually associated with the past, with something no longer present in its original form; eternity, by contrast, points beyond ordinary time. The reference to Severino invites us to read the title as a reflection on the permanence of being and on what appears and disappears in everyday experience.'],
    ['Il risultato non è una semplice astrazione geometrica e nemmeno una rappresentazione figurativa tradizionale.', 'The result is neither a simple geometric abstraction nor a traditional figurative representation.'],
    ['È piuttosto una composizione nella quale possono convivere elementi riconoscibili e forme che sembrano appartenere a una dimensione completamente differente.', 'Instead, it is a composition in which recognizable elements can coexist with forms that seem to belong to a completely different dimension.'],
    ['Tra le tecniche e i materiali documentati nella sua produzione troviamo:', 'Documented materials and techniques in his work include:'],
    ['Il 20 ottobre 2025 Rai Alto Adige ha dedicato a Enrico Vucemillo una puntata della trasmissione Percorsi Creativi, intitolata Errore.', 'On 20 October 2025, Rai Alto Adige dedicated an episode of Percorsi Creativi, titled Errore (Error), to Enrico Vucemillo.'],
    ['Questa intervista merita attenzione perché permette di entrare nella dimensione più personale della sua ricerca.', 'This interview offers a more personal view of his artistic research.'],
    ['Nella pittura tradizionale, l’errore è spesso qualcosa da correggere: un’imprecisione, una deviazione dal progetto iniziale o una difficoltà tecnica.', 'In traditional painting, error is often something to correct: an inaccuracy, a departure from the initial plan or a technical difficulty.'],
    ['Nella ricerca artistica contemporanea, invece, l’errore può diventare una possibilità creativa.', 'In contemporary artistic research, however, error can become a creative possibility.'],
    ['Un segno imprevisto può suggerire una nuova direzione. Una forma che non corrisponde all’intenzione iniziale può generare una composizione più interessante. Una sovrapposizione inattesa può aprire possibilità espressive che non erano state previste.', 'An unexpected mark can suggest a new direction. A form that differs from the original intention can lead to a more compelling composition. An unforeseen layer can open expressive possibilities that were not anticipated.'],
    ['Nel caso di Vucemillo, questo concetto si collega direttamente alla decostruzione dell’immagine.', 'In Vucemillo’s work, this idea is directly connected to the deconstruction of the image.'],
    ['Se l’artista parte da una percezione interiore e la trasforma progressivamente, ogni passaggio può introdurre elementi nuovi.', 'If the artist begins with an inner perception and gradually transforms it, each stage can introduce something new.'],
    ['L’opera finale non è necessariamente la realizzazione fedele di un progetto iniziale, ma il risultato di un processo di ricerca.', 'The final work is not necessarily a faithful execution of an initial plan, but the outcome of a process of inquiry.'],
    ['L’errore, quindi, può diventare una componente del metodo creativo.', 'Error can therefore become part of the creative method.'],
    ['© 2026 Enrico Vucemillo. All rights reserved.', '© 2026 Enrico Vucemillo. Tutti i diritti riservati.'],
    ['The precision is a form of beauty.', 'Precision is a form of beauty.'],
    ['Airbrush', 'Aerografo'],
    ['Pigments', 'Pigmenti'],
    ['Other', 'Altro'],
    ['L’acciaio introduce una componente che non è esclusivamente pittorica: diventa parte integrante della struttura materiale dell’opera.', 'Steel introduces an element that is not purely pictorial: it becomes an integral part of the work’s material structure.'],
    ['Si crea così un dialogo tra:', 'This creates a dialogue between:'],
    ['Le quattro opere sono documentate con dimensioni di 150 × 156 centimetri e con l’impiego di tela, acciaio, pigmenti, olio, acrilico e grafite.', 'The four works are documented at 150 × 156 centimetres and use canvas, steel, pigments, oil, acrylic and graphite.'],
    ['Per informazioni riguardo opere disponibili, acquisizioni, collaborazioni o mostre, scrivimi o usa i recapiti qui sotto.', 'For information about available artworks, acquisitions, collaborations or exhibitions, send a message or use the contact details below.'],
    ['Per informazioni riguardo opere disponibili, acquisizioni, collaborazioni o mostre, invia un messaggio o usa i recapiti qui sotto.', 'For information about available artworks, acquisitions, collaborations or exhibitions, send a message or use the contact details below.'],
    ['Ciclo E. Severino — 2024', 'E. Severino cycle — 2024'],
    ['Ciclo E. Severino — 2023', 'E. Severino cycle — 2023'],
    ['Ciclo E. Severino — 2021', 'E. Severino cycle — 2021'],
    ['Marzo 2023 — Verona', 'March 2023 — Verona'],
    ['Febbraio 2025 — Brescia', 'February 2025 — Brescia'],
    ['Marzo 2025 — Castello', 'March 2025 — Castello'],
    ['Marzo 2025 — Arezzo', 'March 2025 — Arezzo'],
    ['2020 — Parigi', '2020 — Paris'],
    ['Università IUAV di Venezia', 'IUAV University of Venice']
  ];

  const words = new Map();
  const normalize = value => String(value).trim().replace(/[’‘]/g, "'").replace(/[–—]/g, '-').replace(/\s+/g, ' ');
  phrasePairs.forEach(([english, italian]) => {
    words.set(normalize(english), { en: english, it: italian });
    words.set(normalize(italian), { en: english, it: italian });
  });

  const aboutEnglish = {
    biography: `<h3>Artistic profile</h3>
<p>Vuce, the artist name of Enrico Vucemillo, is an Italian artist working in contemporary painting across abstraction, figuration, material experimentation and philosophical reflection. His path developed between Italy and Germany, in dialogue with architecture, drawing and visual art; Merano is an important part of his artistic experience.</p>
<p>His research often begins with memory and personal experience. An initial image is not simply reproduced: it is broken down, reworked and rebuilt through marks, colour and materials. Some works engage with Emanuele Severino’s thought and with themes such as time, being, becoming and myth.</p>
<h3>Origins and education</h3>
<p>Vucemillo’s artistic education began in his family’s sculpture studio, where he encountered clay, hands-on making and the construction of artworks. His bond with his grandfather Lodovico and his interest in Italian artistic experimentation of the 1970s accompanied this development. Artists cited as references include Luciano Fabro, Jannis Kounellis, Mario Merz, Giulio Paolini and Michelangelo Pistoletto.</p>
<p>He later studied architecture, bringing an attention to structure, proportion, function and the organization of space into his artistic practice.</p>
<h3>Professional experience</h3>
<p>In Munich, Germany, he collaborated with R. Segers and Herbert Schultes’ studio. In Italy, he worked with architect Paolo Piva and contributed to teaching activities and drawing courses at IUAV in Venice. Drawing, design and visual art remain connected in his practice.</p>
<h3>Philosophy and creative process</h3>
<p>Emanuele Severino’s thought is an explicit reference in some works; Martin Heidegger’s reflections offer a further context for considering existence and experience. Memory and reality are not treated as fixed images: recollection changes, accumulates details and overlaps with later moments.</p>
<p>The work often begins with an experience, memory or perception, translated into an image through drawing, sometimes in charcoal. Fragmentation, overlays, shifts in colour and layers of material transform the starting point into a new composition. The process explores balances between mark, material and structure rather than simply reproducing the initial image.</p>
<h3>Materials and techniques</h3>
<p>Documented materials include oil, acrylic, graphite, charcoal, pigments, lacquer, pencil and silverpoint. Techniques, supports and dimensions vary from work to work and are listed in the individual artwork records. Some works also include metal supports or components.</p>
<h3>Works and cycles</h3>
<p><em>La nascita del Mito</em> (2024) connects painting and philosophy through myth as a way of interpreting reality. <em>Lo squartamento del Mito</em> (2024) suggests a reading based on fragmentation and the tensions within the image. <em>(ἀρχή) Archè</em> (2023) evokes principle and origin; <em>Il ricordo degli eterni</em> (2021) brings memory and eternity together in dialogue with Severino’s thought. These are interpretive readings; technical details appear in each work’s record.</p>
<h3>SIMUL</h3>
<p>In March 2023, Vucemillo presented <em>SIMUL</em> at Galleria Spazio 6 in Verona, accompanied by a critical text by Gianluigi Guarneri. The project reflects on simultaneity: fragments, layers and echoes of memory bring different perceptions and moments together. The viewer’s encounter with the work contributes to reconstructing the image.</p>
<h3>Selected exhibitions and invitations</h3>
<div class="card-grid" aria-label="Selected exhibitions and invitations">
  <article class="info-card"><div class="info-card__meta">1994 · Venice · Italy</div><h4 class="info-card__title">Design and drawing</h4><p class="info-card__text">Collective design and drawing exhibition.</p></article>
  <article class="info-card"><div class="info-card__meta">2005 · Milan · Italy</div><h4 class="info-card__title">Art exhibition</h4><p class="info-card__text">Art exhibition; the venue is not specified in the available materials.</p></article>
  <article class="info-card"><div class="info-card__meta">2009 · Munich · Germany</div><h4 class="info-card__title">TUM · Workshop</h4><p class="info-card__text">Art workshop and drawing session with TUM.</p></article>
  <article class="info-card"><div class="info-card__meta">2012 · Bolzano · Italy</div><h4 class="info-card__title">Chamber of Commerce</h4><p class="info-card__text">Exhibition of artworks at the Chamber of Commerce.</p></article>
  <article class="info-card"><div class="info-card__meta">2015 · Verona · Italy</div><h4 class="info-card__title">LABA Academy</h4><p class="info-card__text">Exhibition at LABA Academy.</p></article>
  <article class="info-card"><div class="info-card__meta">2018 · Rome · Italy</div><h4 class="info-card__title">Usability Led Colors</h4><p class="info-card__text">Exhibition project presenting the artworks.</p></article>
  <article class="info-card"><div class="info-card__meta">2020 · Rome / Paris</div><h4 class="info-card__title">Via Margutta · ArtExpo</h4><p class="info-card__text">Galleria Via Margutta in Rome and ArtExpo Paris, with a selected work.</p></article>
  <article class="info-card"><div class="info-card__meta">2021 · Haute-Savoie / Parma · France · Italy</div><h4 class="info-card__title">Group and solo shows</h4><p class="info-card__text">International exhibition in Haute-Savoie, curated by M. G. Todaro; solo exhibition at Galleria Italia, Parma, in August.</p></article>
  <article class="info-card"><div class="info-card__meta">2023 · Gabicce Monte · Cremona · Verona</div><h4 class="info-card__title">Exhibitions and SIMUL</h4><p class="info-card__text">Gabicce Monte, 9–10 September; Spazio Gabetti, Cremona; <em>SIMUL</em> project at Galleria Spazio 6, Verona.</p></article>
  <article class="info-card"><div class="info-card__meta">2025 · Brescia · Arezzo · Italy</div><h4 class="info-card__title">Italian group shows</h4><p class="info-card__text">Group exhibitions in Brescia and Arezzo.</p></article>
  <article class="info-card"><div class="info-card__meta">2025 · Florence · Luxembourg · Munich</div><h4 class="info-card__title">Invitations</h4><p class="info-card__text">Invitations to Biennale Arte Firenze, a group exhibition in Luxembourg and artMUC, Munich.</p></article>
  <article class="info-card"><div class="info-card__meta">2026 · Venice · Italy</div><h4 class="info-card__title">Venice Biennale</h4><p class="info-card__text">Exhibition at Spazio Berlendis.</p></article>
</div>
<h3>Awards, selections and publications</h3>
<div class="card-grid" aria-label="Awards, selections and publications">
  <article class="info-card"><div class="info-card__meta">2021 · Trapani · Italy</div><h4 class="info-card__title">S. Tusa Award</h4><p class="info-card__text">First prize at the S. Tusa Award.</p></article>
  <article class="info-card"><div class="info-card__meta">2021 · Italy</div><h4 class="info-card__title">Artist of the Year</h4><p class="info-card__text">First prize, Artist of the Year.</p></article>
  <article class="info-card"><div class="info-card__meta">2022 · Edinburgh · Scotland</div><h4 class="info-card__title">Tusa Award</h4><p class="info-card__text">Listed in the Tusa Award selection.</p></article>
  <article class="info-card"><div class="info-card__meta">2020 · Selections</div><h4 class="info-card__title">Art Now</h4><p class="info-card__text">Selections for <em>Città di New York</em> and <em>Artist of the Year</em>.</p></article>
  <article class="info-card"><div class="info-card__meta">2021 · De Agostini</div><h4 class="info-card__title">Atlante d’Arte</h4><p class="info-card__text">Work selected for <em>Atlante d’Arte</em>, De Agostini.</p></article>
  <article class="info-card"><div class="info-card__meta">2021 · Mondadori</div><h4 class="info-card__title">Mondadori Annual</h4><p class="info-card__text">Included in <em>Annuario Mondadori Arte Contemporanea</em>.</p></article>
  <article class="info-card"><div class="info-card__meta">2023–2025 · Mondadori</div><h4 class="info-card__title">Catalogo Arte Moderna</h4><p class="info-card__text">References in <em>Catalogo Arte Moderna</em> (CAM), Mondadori.</p></article>
  <article class="info-card"><div class="info-card__meta">2023–2024 · Mondadori</div><h4 class="info-card__title">L’arte in cucina</h4><p class="info-card__text"><em>L’arte in cucina. Gli artisti incontrano gli chef</em>, Mondadori.</p></article>
  <article class="info-card"><div class="info-card__meta">2021 · New York · United States</div><h4 class="info-card__title">Agora Gallery</h4><p class="info-card__text">Digital profile at Agora Gallery; not listed as an exhibition.</p></article>
</div>`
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
    const phrase = words.get(normalize(fallback));
    return phrase ? phrase[language] : fallback || '';
  }

  function translateTextNode(node) {
    if (!node.__siteOriginalText) node.__siteOriginalText = node.nodeValue;
    const original = node.__siteOriginalText;
    const value = normalize(original);
    const pair = words.get(value);
    if (!pair) return;
    const leading = original.match(/^\s*/)[0];
    const trailing = original.match(/\s*$/)[0];
    node.nodeValue = `${leading}${pair[language]}${trailing}`;
  }

  function apply() {
    document.documentElement.lang = language;
    document.querySelectorAll('[lang]').forEach(element => {
      element.setAttribute('lang', language);
    });
    const page = location.pathname.split('/').pop();
    const pageTitle = page === 'about.html'
      ? text('Artist Profile — #ENRICO.', 'Profilo artista — #ENRICO.')
      : page === 'artworks.html'
        ? text('Artworks — #ENRICO.', 'Opere — #ENRICO.')
        : page === 'artwork.html'
          ? text('Artwork — #ENRICO.', 'Opera — #ENRICO.')
          : text('#ENRICO. — Art & Proportion', '#ENRICO. — Arte e proporzione');
    if (page !== 'artwork.html' || !window.CMS_CONTENT) document.title = pageTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description && page === 'about.html') {
      description.content = text(
        'Enrico Vucemillo — visual artist. Biography, artistic research, works, exhibitions and essays.',
        'Enrico Vucemillo — artista visivo. Biografia, ricerca artistica, opere, mostre e approfondimenti.'
      );
    }
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);

    document.querySelectorAll('[placeholder], [aria-label], [title]').forEach(element => {
      ['placeholder', 'aria-label', 'title'].forEach(attribute => {
        if (!element.hasAttribute(attribute)) return;
        const key = `__siteOriginal_${attribute}`;
        if (!element[key]) element[key] = element.getAttribute(attribute);
        const pair = words.get(normalize(element[key]));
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
    if (!content) return;
    const bio = document.querySelector('.about__bio');
    if (bio) {
      const bioEnglish = [
        'Vuce, the artist name of Enrico Vucemillo, is an Italian contemporary artist working across painting, architecture and material experimentation.',
        'His work explores memory, images and experience through fragmentation, colour and layered materials.'
      ];
      const italianBio = content.site && Array.isArray(content.site.aboutBio) ? content.site.aboutBio : [];
      const bioContent = language === 'en' ? bioEnglish : italianBio;
      if (bioContent.length) bio.innerHTML = bioContent.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('');
    }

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
        const nextLanguage = language === 'en' ? 'it' : 'en';
        try {
          localStorage.setItem('enrico-language', nextLanguage);
        } catch (error) {
          console.warn('Unable to save the language preference', error);
        }
        location.reload();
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
