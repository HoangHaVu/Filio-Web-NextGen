export const solutionsData = {
  hero: {
    badge: 'Vielfältige Einsatzbereiche',
    title: 'Filio für jeden Anwendungsfall',
    subtitle: 'Ob private Ablage, Freelance-Projekte oder Kanzlei-Workflow: Filio passt sich deinen Bedürfnissen an und bändigt das Dokumentenchaos.',
  },
  categories: [
    { id: 'privat', icon: 'person', label: 'Privat' },
    { id: 'freelancer', icon: 'work', label: 'Freelancer' },
    { id: 'handwerk', icon: 'construction', label: 'Handwerk' },
    { id: 'kmu', icon: 'business', label: 'KMU' },
    { id: 'kanzlei', icon: 'account_balance', label: 'Kanzlei' },
  ],
  details: [
    {
      id: 'freelancer',
      title: 'Für Freelancer: Schluss mit der Belegsuche am Quartalsende',
      problem: 'Rechnungen liegen in E-Mails, Downloads und Portalen verstreut. Die Umsatzsteuervoranmeldung wird zur nächtlichen Zerreißprobe.',
      solution: 'Automatischer Import und KI-Extraktion machen die Buchhaltung zum Kinderspiel.',
      features: [
        { title: 'KI-Extraktion', description: 'Beträge und Daten werden automatisch aus PDFs gelesen.' },
        { title: 'Mail-Import', description: 'Schicke Rechnungen einfach an deine @filio-import.de Adresse.' },
      ],
      recommendedPlan: 'Personal',
      cta: 'Jetzt 14 Tage testen',
    },
    {
      id: 'kmu',
      title: 'Für KMU & Teams: Transparenz statt Schattenarchive',
      problem: 'Dokumente sind in verschiedenen Clouds und lokalen Rechnern versteckt. Niemand weiß, wo der aktuelle Vertrag liegt.',
      solution: 'Ein zentraler "Single Source of Truth" für das ganze Team.',
      features: [
        { title: 'Vertrags-Tracking', description: 'Kündigungsfristen werden automatisch erkannt und erinnert.' },
        { title: 'KI-Chatbot', description: 'Frag dein Archiv nach Informationen aus alten Verträgen.' },
      ],
      recommendedPlan: 'Starter / Pro',
      cta: 'Demo anfordern',
    },
  ],
  datev: {
    title: 'Filio ersetzt nicht DATEV – es macht dich bereit dafür',
    subtitle: '„Wir sind das Bindeglied zwischen deinem täglichen Chaos und der strukturierten Buchhaltung deines Steuerberaters.“',
    table: [
      {
        filio: { title: 'Laufendes Sammeln', desc: 'Mails, Scans und Handy-Fotos werden sofort an Filio geschickt.' },
        datev: { title: 'Geprüfte Daten', desc: 'DATEV erhält keine unscharfen Fotos, sondern KI-optimierte PDFs mit Metadaten.' },
      },
      {
        filio: { title: 'Automatische Klassifizierung', desc: 'Filio erkennt: "Das ist eine Tankquittung", "Das ist Büromaterial".' },
        datev: { title: 'Direkte Schnittstelle', desc: 'Übertragung per DATEV Unternehmen online mit nur einem Klick.' },
      },
      {
        filio: { title: 'Echtzeit-Übersicht', desc: 'Du weißt immer, welche Belege noch fehlen.' },
        datev: { title: 'Weniger Rückfragen', desc: 'Dein Steuerberater spart Zeit – und du bares Geld.' },
      },
    ],
  },
};
