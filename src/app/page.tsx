import Link from "next/link";

const plans = [
  {
    name: "Gratis",
    price: "0",
    period: "",
    description: "Zum Ausprobieren",
    features: [
      "3 Erklarungen pro Tag",
      "Alle 3 Schwierigkeitsstufen",
      "Foto-Upload",
    ],
    limitations: ["Keine Kamera-Funktion", "Werbung"],
    cta: "Kostenlos starten",
    href: "/erklaerung",
    highlighted: false,
  },
  {
    name: "Schuler",
    price: "5,99",
    period: "/Monat",
    description: "Fur regelmassiges Lernen",
    features: [
      "Unbegrenzte Erklarungen",
      "Alle 3 Schwierigkeitsstufen",
      "Kamera & Foto-Upload",
      "Keine Werbung",
      "Verlauf der letzten 30 Tage",
    ],
    limitations: [],
    cta: "Jetzt starten",
    href: "/erklaerung",
    highlighted: true,
  },
  {
    name: "Familie",
    price: "9,99",
    period: "/Monat",
    description: "Fur bis zu 4 Kinder",
    features: [
      "Alles aus Schuler",
      "Bis zu 4 Profile",
      "Eltern-Dashboard",
      "Lern-Statistiken",
      "Unbegrenzter Verlauf",
    ],
    limitations: [],
    cta: "Familie starten",
    href: "/erklaerung",
    highlighted: false,
  },
];

const faqs = [
  {
    q: "Gibt die App Losungen aus?",
    a: "Nein! Die App erklart nur den Losungsweg und die Konzepte. Die Losung musst du selbst erarbeiten.",
  },
  {
    q: "Kann ich jederzeit kundigen?",
    a: "Ja, monatlich kundbar. Keine versteckten Kosten.",
  },
  {
    q: "Welche Facher werden unterstutzt?",
    a: "Mathe, Physik, Chemie, Biologie, Deutsch, Englisch und mehr -- alles was man fotografieren kann.",
  },
  {
    q: "Fur welche Altersgruppe ist die App?",
    a: "Die App ist fur Schuler von 10 bis 18 Jahren konzipiert, kann aber von jedem genutzt werden, der etwas lernen mochte.",
  },
  {
    q: "Wie funktioniert die KI-Erklarung?",
    a: "Unsere KI analysiert dein Foto, erkennt die Aufgabe und erklart dir Schritt fur Schritt den Losungsweg -- ohne die Losung zu verraten.",
  },
];

export default function Home() {
  return (
    <main className="min-h-dvh">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-5 py-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
              <span className="text-white font-black text-sm">F</span>
            </div>
            <span className="font-bold text-slate-800">Fintutto</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm text-slate-600">
            <a href="#features" className="hover:text-primary-600 transition-colors">Features</a>
            <a href="#so-gehts" className="hover:text-primary-600 transition-colors">So geht&apos;s</a>
            <a href="#preise" className="hover:text-primary-600 transition-colors">Preise</a>
            <a href="#faq" className="hover:text-primary-600 transition-colors">FAQ</a>
          </div>
          <Link
            href="/erklaerung"
            className="bg-primary-600 text-white rounded-xl py-2 px-4 text-sm font-semibold hover:bg-primary-700 active:scale-95 transition-all"
          >
            App starten
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500 via-primary-600 to-primary-800" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-accent-400 rounded-full blur-3xl" />
          <div className="absolute top-40 right-1/4 w-40 h-40 bg-purple-400 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-5xl mx-auto px-5 pt-16 pb-20 text-center text-white">
          <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse-soft" />
            <span className="text-xs font-medium">Fintutto Lern-App</span>
            <span className="text-[10px] opacity-70">|</span>
            <span className="text-xs opacity-90">KI-gestutzt</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-4">
            Ich erklar&apos;s dir
            <br />
            <span className="text-accent-300">einfach.</span>
          </h1>

          <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-lg mx-auto mb-10">
            Fotografiere deine Aufgabe und bekomme sie so erklart, dass du sie
            wirklich verstehst. Keine Losungen -- nur echtes Verstandnis.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/erklaerung"
              className="inline-flex items-center gap-2 bg-white text-primary-700 rounded-2xl py-4 px-8 font-bold text-sm hover:bg-white/90 active:scale-95 transition-all shadow-xl shadow-black/10"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z"
                />
              </svg>
              Aufgabe fotografieren
            </Link>
            <a
              href="#so-gehts"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium transition-colors"
            >
              So funktioniert&apos;s
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-6 mt-12 text-white/60 text-xs">
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
              </svg>
              DSGVO-konform
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
              </svg>
              Schulkonform
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
              </svg>
              Sofort-Erklarungen
            </div>
          </div>
        </div>
      </section>

      {/* What makes us special */}
      <section id="features" className="max-w-5xl mx-auto px-5 py-16 sm:py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">
            Was diese App <span className="text-primary-600">besonders</span> macht
          </h2>
          <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
            Nicht einfach nur eine Hausaufgaben-App. Wir helfen dir, wirklich zu verstehen.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {[
            {
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                </svg>
              ),
              title: "Schulkonform",
              desc: "Keine Losungen -- nur Erklarungen. Die App hilft beim Verstehen, nicht beim Abschreiben. Lehrer lieben das.",
              gradient: "from-primary-400 to-primary-500",
            },
            {
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
                </svg>
              ),
              title: "KI-Power",
              desc: "Modernste KI erkennt deine Aufgabe vom Foto und erklart sie verstandlich -- in Sekunden.",
              gradient: "from-purple-400 to-purple-500",
            },
            {
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
                </svg>
              ),
              title: "3 Schwierigkeitslevel",
              desc: "Von der einfachen Erklarung bis zur kinderleichten Version. Jeder lernt anders -- und das ist okay.",
              gradient: "from-accent-400 to-accent-500",
            },
            {
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                </svg>
              ),
              title: "Mobile-First",
              desc: "Optimiert furs Smartphone. Einfach Foto machen und sofort loslegen -- uberall und jederzeit.",
              gradient: "from-green-400 to-green-500",
            },
            {
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                </svg>
              ),
              title: "Alle Facher",
              desc: "Mathe, Physik, Chemie, Bio, Deutsch, Englisch -- alles was man fotografieren und erklaren kann.",
              gradient: "from-sky-400 to-sky-500",
            },
            {
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                </svg>
              ),
              title: "DSGVO-konform",
              desc: "Deine Daten sind sicher. Serverstandort Deutschland, keine Weitergabe an Dritte.",
              gradient: "from-rose-400 to-rose-500",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-4 shadow-md`}
              >
                {feature.icon}
              </div>
              <h3 className="font-bold text-slate-800 mb-1">{feature.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="so-gehts" className="bg-gradient-to-br from-slate-800 to-slate-900 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              So einfach geht&apos;s
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              In 3 Schritten zur Erklarung
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                step: "1",
                title: "Fotografieren",
                desc: "Mach ein Foto von deiner Aufgabe aus dem Schulbuch, Arbeitsblatt oder von der Tafel.",
                gradient: "from-primary-400 to-primary-500",
              },
              {
                step: "2",
                title: "Schwierigkeit wahlen",
                desc: "Wahle, wie einfach die Erklarung sein soll -- von leicht verstandlich bis kinderleicht.",
                gradient: "from-purple-400 to-purple-500",
              },
              {
                step: "3",
                title: "Verstehen",
                desc: "Bekomme eine verstandliche Erklarung. Keine Losung, sondern echtes Verstandnis fur den Losungsweg.",
                gradient: "from-accent-400 to-accent-500",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="text-center"
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white font-black text-2xl shadow-lg mx-auto mb-4`}
                >
                  {item.step}
                </div>
                <h3 className="font-bold text-white text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/erklaerung"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-400 to-accent-500 text-white rounded-2xl py-4 px-8 font-bold text-sm hover:from-accent-500 hover:to-accent-600 active:scale-95 transition-all shadow-lg shadow-accent-500/25"
            >
              Jetzt ausprobieren
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="preise" className="max-w-5xl mx-auto px-5 py-16 sm:py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">
            Faire Preise fur echtes <span className="text-primary-600">Verstandnis</span>
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Investition in Bildung, die sich lohnt
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 shadow-sm border transition-all ${
                plan.highlighted
                  ? "bg-gradient-to-br from-primary-500 to-primary-600 text-white border-transparent shadow-xl shadow-primary-500/20 sm:scale-105"
                  : "bg-white border-slate-100"
              }`}
            >
              {plan.highlighted && (
                <div className="inline-block bg-white/20 rounded-full px-3 py-1 text-[10px] font-bold mb-3 backdrop-blur-sm">
                  Beliebteste Wahl
                </div>
              )}

              <h3
                className={`font-bold text-lg ${
                  plan.highlighted ? "" : "text-slate-800"
                }`}
              >
                {plan.name}
              </h3>
              <p
                className={`text-xs mt-0.5 mb-4 ${
                  plan.highlighted ? "text-white/70" : "text-slate-400"
                }`}
              >
                {plan.description}
              </p>

              <div className="flex items-baseline gap-1 mb-5">
                <span className="text-4xl font-black">{plan.price}&euro;</span>
                {plan.period && (
                  <span
                    className={`text-sm ${
                      plan.highlighted ? "text-white/70" : "text-slate-400"
                    }`}
                  >
                    {plan.period}
                  </span>
                )}
              </div>

              <ul className="space-y-2.5 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <svg
                      className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                        plan.highlighted ? "text-white" : "text-green-500"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2.5}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m4.5 12.75 6 6 9-13.5"
                      />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
                {plan.limitations.map((limitation) => (
                  <li
                    key={limitation}
                    className={`flex items-start gap-2 text-sm ${
                      plan.highlighted ? "text-white/50" : "text-slate-400"
                    }`}
                  >
                    <svg
                      className="w-4 h-4 flex-shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2.5}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18 18 6M6 6l12 12"
                      />
                    </svg>
                    <span>{limitation}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`block text-center rounded-xl py-3 px-4 font-bold text-sm transition-all active:scale-95 ${
                  plan.highlighted
                    ? "bg-white text-primary-600 hover:bg-white/90"
                    : "bg-primary-50 text-primary-600 hover:bg-primary-100"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-slate-50 py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">
              Haufig gestellte Fragen
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Alles was du wissen musst
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
              >
                <h3 className="font-bold text-sm text-slate-800">{faq.q}</h3>
                <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-5 py-16 sm:py-20">
        <div className="bg-gradient-to-br from-primary-500 via-primary-600 to-primary-800 rounded-3xl p-8 sm:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-5 right-10 w-32 h-32 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-5 left-10 w-40 h-40 bg-accent-400 rounded-full blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">Bereit zum Verstehen?</h2>
            <p className="text-sm sm:text-base text-white/80 mb-8 max-w-md mx-auto">
              Mach ein Foto und verstehe deine Aufgabe in Sekunden. Kostenlos ausprobieren -- ohne Anmeldung.
            </p>
            <Link
              href="/erklaerung"
              className="inline-flex items-center gap-2 bg-white text-primary-700 rounded-2xl py-4 px-8 font-bold text-sm hover:bg-white/90 active:scale-95 transition-all shadow-xl shadow-black/10"
            >
              Jetzt kostenlos starten
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-5xl mx-auto px-5">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            {/* Company */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-black text-sm">F</span>
                </div>
                <span className="font-bold">Fintutto</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Ich erklar&apos;s dir einfach. Die KI-Lern-App, die Aufgaben erklart statt Losungen zu verraten.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-bold text-sm mb-3">App</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="/erklaerung" className="hover:text-white transition-colors">Aufgabe erklaren</Link></li>
                <li><a href="#preise" className="hover:text-white transition-colors">Preise</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-bold text-sm mb-3">Rechtliches</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="/impressum" className="hover:text-white transition-colors">Impressum</Link></li>
                <li><Link href="/datenschutz" className="hover:text-white transition-colors">Datenschutzerklarung</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              &copy; {new Date().getFullYear()} Fintutto UG (haftungsbeschrankt). Alle Rechte vorbehalten.
            </p>
            <p className="text-xs text-slate-500">
              Made with Fintutto -- alles verstehen.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
