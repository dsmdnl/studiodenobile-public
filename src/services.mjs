// Contenuti dei servizi: usati sia per l'elenco in homepage sia per le pagine servizi/<slug>.html.
// Testi informativi generici: da far rileggere al Dott. de Nobile prima della pubblicazione.

export const services = [
  {
    slug: 'conservativa-endodonzia',
    title: 'Conservativa ed Endodonzia',
    short: 'Cura delle carie e devitalizzazioni per salvare il dente naturale.',
    image: 'sala-operatoria-1',
    intro:
      'Curare un dente invece di sostituirlo. La conservativa ripara i danni della carie, l’endodonzia tratta l’interno del dente quando la polpa è infiammata o infetta.',
    what: [
      'La conservativa si occupa di rimuovere la carie e ricostruire il dente con materiali estetici del colore naturale dello smalto, recuperandone forma e funzione.',
      'Quando la carie raggiunge la polpa – il tessuto interno con nervi e vasi – serve la terapia endodontica, comunemente chiamata devitalizzazione: i canali vengono puliti, disinfettati e sigillati per conservare il dente nella bocca.',
    ],
    when: [
      'Sensibilità al caldo, al freddo o ai dolci',
      'Dolore durante la masticazione',
      'Carie visibili o macchie scure sullo smalto',
      'Otturazioni vecchie, fratturate o infiltrate',
      'Dolore spontaneo, anche notturno, o gonfiore',
    ],
    how: [
      ['Diagnosi', 'Visita e, se necessario, radiografie per valutare l’estensione del problema.'],
      ['Anestesia locale', 'Lavoriamo in modo che la seduta sia confortevole.'],
      ['Trattamento', 'Rimozione della carie e otturazione, oppure pulizia e sigillatura dei canali.'],
      ['Ricostruzione e controllo', 'Ricostruiamo il dente e programmiamo i controlli successivi.'],
    ],
    faq: [
      ['La devitalizzazione fa male?', 'Si esegue in anestesia locale, quindi durante la seduta non si avverte dolore. Nei giorni successivi può esserci un leggero fastidio, di solito gestibile con un comune antidolorifico.'],
      ['Quante sedute servono?', 'Dipende dal dente e dalla situazione clinica: spesso una o due sedute sono sufficienti.'],
      ['Dopo una devitalizzazione serve una corona?', 'Non sempre. Valutiamo caso per caso quanto tessuto sano rimane e quale ricostruzione offre la protezione migliore.'],
    ],
  },
  {
    slug: 'protesi',
    title: 'Protesi',
    short: 'Corone, ponti e protesi su misura per ridare funzione ed estetica.',
    image: 'scanner',
    intro:
      'Restituire un sorriso completo, stabile e naturale. Progettiamo ogni protesi su misura, partendo da impronte digitali precise.',
    what: [
      'La protesi dentale sostituisce denti mancanti o ricopre denti molto compromessi. Può essere fissa – corone, faccette, ponti, protesi su impianti – oppure mobile.',
      'Lavoriamo a stretto contatto con il laboratorio odontotecnico, condividendo le scansioni digitali, per ottenere un risultato preciso sia nella funzione sia nell’estetica.',
    ],
    when: [
      'Denti molto danneggiati o fratturati',
      'Uno o più denti mancanti',
      'Protesi vecchie, instabili o poco confortevoli',
      'Desiderio di migliorare l’estetica del sorriso',
    ],
    how: [
      ['Valutazione', 'Analizziamo la situazione e le soluzioni possibili, fisse o mobili.'],
      ['Impronte digitali', 'Con lo scanner intraorale acquisiamo un modello 3D della bocca.'],
      ['Progettazione e prove', 'Il laboratorio realizza la protesi, che proviamo e rifiniamo insieme a te.'],
      ['Consegna e controlli', 'Consegniamo la protesi definitiva e la seguiamo nel tempo.'],
    ],
    faq: [
      ['Meglio una protesi fissa o mobile?', 'Dipende dal numero di denti mancanti, dalla salute di gengive e osso e dalle tue esigenze. Ne parliamo durante la visita, illustrando vantaggi e limiti di ogni soluzione.'],
      ['Quanto dura una protesi?', 'Con una corretta igiene e controlli regolari una protesi ben realizzata dura molti anni.'],
      ['Servono le impronte con la pasta?', 'Nella maggior parte dei casi no: utilizziamo lo scanner intraorale, più rapido e confortevole.'],
    ],
  },
  {
    slug: 'chirurgia',
    title: 'Chirurgia orale',
    short: 'Estrazioni, denti del giudizio e interventi di chirurgia orale.',
    image: 'sala-operatoria-1',
    intro:
      'Interventi pianificati con cura, grazie alla diagnostica 3D in studio, per essere il più possibile precisi e poco invasivi.',
    what: [
      'La chirurgia orale comprende le estrazioni semplici e complesse, la rimozione dei denti del giudizio inclusi e gli interventi preparatori all’implantologia.',
      'Grazie alla CBCT eseguita direttamente in studio possiamo studiare in tre dimensioni la posizione dei denti e delle strutture vicine prima dell’intervento.',
    ],
    when: [
      'Denti del giudizio inclusi o che causano dolore',
      'Denti non più recuperabili',
      'Preparazione dell’osso prima di un impianto',
      'Lesioni dei tessuti orali da approfondire',
    ],
    how: [
      ['Studio del caso', 'Visita ed esami radiografici, anche tridimensionali.'],
      ['Pianificazione', 'Ti spieghiamo l’intervento, i tempi e come prepararti.'],
      ['Intervento', 'In anestesia locale, con tecniche il più possibile conservative.'],
      ['Decorso', 'Indicazioni scritte per i giorni successivi e controllo programmato.'],
    ],
    faq: [
      ['I denti del giudizio vanno sempre tolti?', 'No. Si rimuovono quando causano problemi o rischiano di danneggiare i denti vicini. Lo valutiamo con la visita e le radiografie.'],
      ['Cosa succede dopo l’estrazione?', 'Nei primi giorni possono comparire gonfiore e un lieve fastidio. Ti diamo tutte le indicazioni per un recupero sereno.'],
      ['Quanto tempo serve per riprendersi?', 'Per la maggior parte degli interventi bastano pochi giorni per tornare alle normali attività.'],
    ],
  },
  {
    slug: 'implantologia',
    title: 'Implantologia',
    short: 'Sostituire i denti mancanti con radici artificiali in titanio.',
    image: 'sala-radiologica',
    intro:
      'Tornare a masticare e sorridere con sicurezza. Gli impianti sostituiscono la radice del dente mancante e sostengono denti fissi dall’aspetto naturale.',
    what: [
      'Un impianto è una piccola vite in titanio, materiale biocompatibile, che viene inserita nell’osso e si integra con esso. Sopra l’impianto si fissa una corona, un ponte o una protesi completa.',
      'Pianifichiamo ogni intervento sulla base della tomografia CBCT, che permette di valutare con precisione quantità e qualità dell’osso.',
    ],
    when: [
      'Uno o più denti mancanti',
      'Denti non recuperabili da sostituire',
      'Protesi mobile instabile o scomoda',
      'Desiderio di una soluzione fissa',
    ],
    how: [
      ['Diagnosi 3D', 'Visita e CBCT per studiare l’osso disponibile.'],
      ['Pianificazione', 'Definiamo numero e posizione degli impianti e i tempi del percorso.'],
      ['Inserimento', 'Intervento in anestesia locale.'],
      ['Denti definitivi', 'Dopo l’integrazione dell’impianto realizziamo la protesi finale.'],
    ],
    faq: [
      ['L’intervento è doloroso?', 'Si esegue in anestesia locale. Nei giorni successivi il fastidio è generalmente contenuto e gestibile.'],
      ['Quanto tempo richiede il percorso?', 'Dipende dalla situazione dell’osso e dal tipo di riabilitazione. Durante la visita ti indichiamo tempi realistici per il tuo caso.'],
      ['Tutti possono fare un impianto?', 'Nella maggior parte dei casi sì, ma valutiamo sempre salute generale, quantità di osso e abitudini come il fumo.'],
    ],
  },
  {
    slug: 'parodontologia',
    title: 'Parodontologia',
    short: 'Prevenzione e cura di gengive e tessuti di sostegno del dente.',
    image: 'sala-operatoria-1',
    intro:
      'Gengive sane sono la base di un sorriso che dura. Preveniamo e curiamo la malattia parodontale con percorsi su misura.',
    what: [
      'La parodontite – spesso chiamata piorrea – è un’infiammazione cronica dei tessuti che sostengono il dente. Se non trattata può portare alla mobilità e alla perdita dei denti.',
      'Con diagnosi precoce, igiene professionale e un programma di mantenimento è possibile controllarla nel tempo.',
    ],
    when: [
      'Gengive che sanguinano durante lo spazzolamento',
      'Alito cattivo persistente',
      'Gengive ritirate o denti che sembrano più lunghi',
      'Denti che si muovono',
    ],
    how: [
      ['Valutazione parodontale', 'Misuriamo lo stato delle gengive e dell’osso di sostegno.'],
      ['Igiene professionale', 'Rimozione di placca e tartaro sopra e sotto la gengiva.'],
      ['Terapia', 'Trattamenti mirati in base alla gravità della situazione.'],
      ['Mantenimento', 'Richiami periodici per mantenere i risultati nel tempo.'],
    ],
    faq: [
      ['La piorrea si cura?', 'La parodontite si può tenere sotto controllo in modo efficace, soprattutto se intercettata presto e seguita con richiami regolari.'],
      ['Ogni quanto fare l’igiene professionale?', 'In genere ogni sei mesi, ma la frequenza va personalizzata in base alla salute delle gengive.'],
      ['Il sanguinamento delle gengive è normale?', 'No: è spesso il primo segnale di infiammazione. Conviene fare un controllo.'],
    ],
  },
  {
    slug: 'radiologia',
    title: 'Radiologia OPT e CBCT',
    short: 'Radiografie panoramiche e tomografie 3D direttamente in studio.',
    image: 'sala-radiologica',
    intro:
      'Una diagnosi precisa parte da immagini precise. In studio eseguiamo radiografie panoramiche e tomografie tridimensionali, senza spostarti altrove.',
    what: [
      'L’OPT, o ortopantomografia, è la radiografia panoramica che mostra in un’unica immagine tutti i denti, le arcate e le articolazioni.',
      'La CBCT, tomografia cone beam, offre una visione tridimensionale di denti e ossa: è fondamentale per pianificare impianti, interventi chirurgici e cure complesse.',
    ],
    when: [
      'Prima visita e controlli periodici',
      'Pianificazione di impianti',
      'Denti del giudizio o denti inclusi',
      'Cure canalari complesse',
    ],
    how: [
      ['Indicazione', 'Eseguiamo l’esame solo quando è utile alla diagnosi.'],
      ['Esame', 'Pochi secondi, in piedi o seduti, senza alcun fastidio.'],
      ['Lettura', 'Le immagini sono subito disponibili e le guardiamo insieme a te.'],
    ],
    faq: [
      ['Le radiografie sono pericolose?', 'Le apparecchiature digitali utilizzano dosi contenute. Prescriviamo gli esami solo quando servono davvero.'],
      ['Che differenza c’è tra OPT e CBCT?', 'L’OPT è un’immagine panoramica bidimensionale; la CBCT è un esame tridimensionale, più dettagliato, usato per casi specifici.'],
      ['Devo prenotare l’esame a parte?', 'Gli esami vengono eseguiti in studio, di solito durante la visita stessa.'],
    ],
  },
  {
    slug: 'scanner-intraorale',
    title: 'Scanner intraorale',
    short: 'Impronte digitali precise, senza paste e senza fastidi.',
    image: 'scanner',
    intro:
      'Addio alle impronte con la pasta. Lo scanner intraorale crea in pochi minuti un modello 3D della tua bocca.',
    what: [
      'Lo scanner intraorale è una piccola telecamera che, passata delicatamente sui denti, ricostruisce un modello tridimensionale ad alta precisione.',
      'Il modello digitale viene inviato direttamente al laboratorio odontotecnico e ci permette di mostrarti a video la situazione della tua bocca.',
    ],
    when: [
      'Corone, faccette e protesi',
      'Protesi su impianti',
      'Trattamenti ortodontici',
      'Bite e dispositivi su misura',
    ],
    how: [
      ['Scansione', 'Passiamo lo scanner sulle arcate: pochi minuti, senza paste.'],
      ['Modello 3D', 'Il risultato compare subito a video e lo commentiamo insieme.'],
      ['Invio digitale', 'Il file arriva al laboratorio senza passaggi intermedi.'],
    ],
    faq: [
      ['Quanto dura una scansione?', 'Pochi minuti per arcata.'],
      ['È adatto a chi ha il riflesso del vomito?', 'Sì, è proprio uno dei vantaggi principali rispetto alle impronte tradizionali.'],
      ['Sostituisce sempre le impronte tradizionali?', 'Nella maggior parte dei casi sì; in alcune situazioni particolari possiamo ancora preferire le impronte classiche.'],
    ],
  },
  {
    slug: 'ortodonzia',
    title: 'Ortodonzia',
    short: 'Allineare i denti a ogni età, con apparecchi fissi o mobili.',
    image: 'prima-visita',
    intro:
      'Un sorriso allineato è anche un sorriso più sano. Correggiamo la posizione dei denti e il morso in bambini, ragazzi e adulti.',
    what: [
      'L’ortodonzia corregge denti storti, affollati o distanziati e i difetti del morso, migliorando estetica, masticazione e facilità di igiene.',
      'In base all’età e al caso valutiamo apparecchi fissi, mobili o, quando indicati, allineatori trasparenti.',
    ],
    when: [
      'Denti storti o affollati',
      'Spazi tra i denti',
      'Morso non corretto',
      'Bambini: intercettare precocemente i problemi di crescita',
    ],
    how: [
      ['Documentazione', 'Visita, fotografie, radiografie e scansione digitale.'],
      ['Piano di trattamento', 'Ti mostriamo l’obiettivo, le opzioni e la durata prevista.'],
      ['Terapia', 'Applicazione dell’apparecchio e controlli periodici.'],
      ['Contenzione', 'Manteniamo il risultato raggiunto nel tempo.'],
    ],
    faq: [
      ['A che età fare la prima visita ortodontica?', 'Un primo controllo verso i 6–7 anni permette di intercettare eventuali problemi di crescita. Ma non c’è un’età massima: si può intervenire anche da adulti.'],
      ['Quanto dura un trattamento?', 'Dipende dal caso: da alcuni mesi a un paio d’anni. Te lo indichiamo nel piano di trattamento.'],
      ['Gli allineatori trasparenti vanno bene per tutti?', 'Sono un’ottima soluzione in molti casi, ma non in tutti. Valutiamo insieme l’opzione più adatta.'],
    ],
  },
  {
    slug: 'pedodonzia',
    title: 'Pedodonzia',
    short: 'Cure dentali per bambini, in una sala pensata per loro.',
    image: 'sala-operatoria-2',
    intro:
      'Il dentista può essere un posto sereno. Accogliamo i più piccoli in una sala dedicata, con tempi e modi pensati per loro.',
    what: [
      'La pedodonzia è l’odontoiatria dedicata ai bambini: prevenzione, cura dei denti da latte e dei primi denti permanenti, educazione all’igiene orale.',
      'Un’esperienza positiva da piccoli costruisce un buon rapporto con il dentista per tutta la vita.',
    ],
    when: [
      'Prima visita di controllo',
      'Carie sui denti da latte',
      'Sigillature dei molari permanenti',
      'Abitudini come il succhiamento del dito o del ciuccio',
    ],
    how: [
      ['Accoglienza', 'Facciamo conoscere al bambino lo studio e gli strumenti, con calma.'],
      ['Prevenzione', 'Igiene, sigillature e consigli pratici per genitori e bambini.'],
      ['Cure', 'Quando necessarie, con un approccio graduale e rassicurante.'],
    ],
    faq: [
      ['Quando portare il bambino dal dentista per la prima volta?', 'Consigliamo una prima visita intorno ai 3 anni, o prima se notate qualcosa di insolito.'],
      ['I denti da latte vanno curati?', 'Sì: sono importanti per masticare, parlare e guidare la crescita dei denti permanenti.'],
      ['Come preparare il bambino alla visita?', 'Parlatene con naturalezza, senza trasmettere ansia. Al resto pensiamo noi.'],
    ],
  },
];
