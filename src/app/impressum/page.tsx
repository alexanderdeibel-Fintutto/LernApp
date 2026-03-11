import Link from "next/link";

export default function ImpressumPage() {
  return (
    <main className="min-h-dvh">
      {/* Header */}
      <nav className="glass border-b border-slate-200/50">
        <div className="max-w-3xl mx-auto flex items-center justify-between px-5 py-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
              <span className="text-white font-black text-sm">F</span>
            </div>
            <span className="font-bold text-slate-800">Fintutto</span>
          </Link>
          <Link
            href="/"
            className="text-sm text-slate-500 hover:text-primary-600 transition-colors"
          >
            Zuruck zur Startseite
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-5 py-10 sm:py-16">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-8">Impressum</h1>

        <div className="prose prose-slate max-w-none space-y-6 text-sm leading-relaxed text-slate-600">
          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">Angaben gemass &sect; 5 TMG</h2>
            <p>
              Fintutto UG (haftungsbeschrankt)<br />
              [Strasse und Hausnummer]<br />
              [PLZ] [Ort]<br />
              Deutschland
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">Vertreten durch</h2>
            <p>
              Geschaftsfuhrer: [Name des Geschaftsfuhrers]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">Kontakt</h2>
            <p>
              E-Mail: kontakt@fintutto.de<br />
              Telefon: [Telefonnummer]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">Registereintrag</h2>
            <p>
              Eintragung im Handelsregister<br />
              Registergericht: [Amtsgericht / Ort]<br />
              Registernummer: HRB [Nummer]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">Umsatzsteuer-ID</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemass &sect; 27a Umsatzsteuergesetz:<br />
              DE [Nummer]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">Verantwortlich fur den Inhalt nach &sect; 55 Abs. 2 RStV</h2>
            <p>
              [Name]<br />
              [Adresse]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">EU-Streitschlichtung</h2>
            <p>
              Die Europaische Kommission stellt eine Plattform zur
              Online-Streitbeilegung (OS) bereit. Unsere E-Mail-Adresse finden
              Sie oben im Impressum.
            </p>
            <p>
              Wir sind nicht bereit oder verpflichtet, an
              Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
              teilzunehmen.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">Haftung fur Inhalte</h2>
            <p>
              Als Diensteanbieter sind wir gemass &sect; 7 Abs. 1 TMG fur eigene Inhalte
              auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach
              &sect;&sect; 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht
              verpflichtet, ubermittelte oder gespeicherte fremde Informationen zu
              uberwachen oder nach Umstanden zu forschen, die auf eine
              rechtswidrige Tatigkeit hinweisen.
            </p>
            <p>
              Verpflichtungen zur Entfernung oder Sperrung der Nutzung von
              Informationen nach den allgemeinen Gesetzen bleiben hiervon
              unberuhrt. Eine diesbezugliche Haftung ist jedoch erst ab dem
              Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung moglich.
              Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir
              diese Inhalte umgehend entfernen.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">Haftung fur Links</h2>
            <p>
              Unser Angebot enthalt Links zu externen Websites Dritter, auf deren
              Inhalte wir keinen Einfluss haben. Deshalb konnen wir fur diese
              fremden Inhalte auch keine Gewahr ubernehmen. Fur die Inhalte der
              verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber
              der Seiten verantwortlich. Die verlinkten Seiten wurden zum
              Zeitpunkt der Verlinkung auf mogliche Rechtsverstosse uberpruft.
              Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht
              erkennbar.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">Urheberrecht</h2>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
              diesen Seiten unterliegen dem deutschen Urheberrecht. Die
              Vervielfaltigung, Bearbeitung, Verbreitung und jede Art der
              Verwertung ausserhalb der Grenzen des Urheberrechtes bedurfen der
              schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-6">
        <div className="max-w-3xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} Fintutto UG (haftungsbeschrankt)
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <Link href="/datenschutz" className="hover:text-primary-600 transition-colors">Datenschutz</Link>
            <Link href="/" className="hover:text-primary-600 transition-colors">Startseite</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
