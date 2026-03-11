import Link from "next/link";

export default function DatenschutzPage() {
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
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">Datenschutzerklarung</h1>
        <p className="text-sm text-slate-500 mb-8">Stand: Marz 2026</p>

        <div className="prose prose-slate max-w-none space-y-8 text-sm leading-relaxed text-slate-600">

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">1. Datenschutz auf einen Blick</h2>
            <h3 className="text-base font-semibold text-slate-700 mb-1">Allgemeine Hinweise</h3>
            <p>
              Die folgenden Hinweise geben einen einfachen Uberblick daruber, was
              mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website
              besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie
              personlich identifiziert werden konnen.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">2. Verantwortliche Stelle</h2>
            <p>
              Die verantwortliche Stelle fur die Datenverarbeitung auf dieser
              Website ist:
            </p>
            <p>
              Fintutto UG (haftungsbeschrankt)<br />
              [Strasse und Hausnummer]<br />
              [PLZ] [Ort]<br />
              Deutschland
            </p>
            <p>
              E-Mail: kontakt@fintutto.de<br />
              Telefon: [Telefonnummer]
            </p>
            <p>
              Verantwortliche Stelle ist die naturliche oder juristische Person,
              die allein oder gemeinsam mit anderen uber die Zwecke und Mittel der
              Verarbeitung von personenbezogenen Daten entscheidet.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">3. Datenerfassung auf unserer Website</h2>

            <h3 className="text-base font-semibold text-slate-700 mb-1 mt-4">Server-Log-Dateien</h3>
            <p>
              Der Provider der Seiten erhebt und speichert automatisch
              Informationen in so genannten Server-Log-Dateien, die Ihr Browser
              automatisch an uns ubermittelt. Dies sind:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Browsertyp und Browserversion</li>
              <li>Verwendetes Betriebssystem</li>
              <li>Referrer URL</li>
              <li>Hostname des zugreifenden Rechners</li>
              <li>Uhrzeit der Serveranfrage</li>
              <li>IP-Adresse</li>
            </ul>
            <p className="mt-2">
              Eine Zusammenfuhrung dieser Daten mit anderen Datenquellen wird
              nicht vorgenommen. Die Erfassung dieser Daten erfolgt auf Grundlage
              von Art. 6 Abs. 1 lit. f DSGVO.
            </p>

            <h3 className="text-base font-semibold text-slate-700 mb-1 mt-4">Nutzung der App-Funktionen</h3>
            <p>
              Wenn Sie ein Foto Ihrer Aufgabe hochladen, wird dieses Bild an
              unseren Server ubertragen und zur Verarbeitung an einen
              KI-Dienstleister (Anthropic) weitergeleitet. Das Bild wird
              ausschliesslich zur Erstellung der Erklarung verwendet und nicht
              dauerhaft gespeichert. Die Verarbeitung erfolgt auf Grundlage von
              Art. 6 Abs. 1 lit. b DSGVO (Vertragserfullung).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">4. KI-Verarbeitung und Drittanbieter</h2>
            <p>
              Zur Erstellung der Erklarungen nutzen wir den KI-Dienst von
              Anthropic (Claude). Dabei werden die hochgeladenen Aufgabenbilder
              an die Server von Anthropic ubermittelt. Anthropic verarbeitet
              diese Daten gemass ihrer eigenen Datenschutzrichtlinie.
            </p>
            <p>
              Wir ubermitteln keine personenbezogenen Daten uber Ihre Person an
              Anthropic -- lediglich das Bild der Aufgabe und die gewahlte
              Schwierigkeitsstufe.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">5. Cookies</h2>
            <p>
              Unsere Website verwendet derzeit keine Tracking-Cookies. Es werden
              nur technisch notwendige Cookies eingesetzt, die fur den Betrieb der
              Website erforderlich sind. Diese Cookies werden auf Grundlage von
              Art. 6 Abs. 1 lit. f DSGVO gespeichert.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">6. Ihre Rechte</h2>
            <p>Sie haben jederzeit das Recht:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>
                <strong>Auskunft</strong> uber Ihre bei uns gespeicherten
                personenbezogenen Daten zu erhalten (Art. 15 DSGVO)
              </li>
              <li>
                <strong>Berichtigung</strong> unrichtiger personenbezogener Daten
                zu verlangen (Art. 16 DSGVO)
              </li>
              <li>
                <strong>Loschung</strong> Ihrer bei uns gespeicherten
                personenbezogenen Daten zu verlangen (Art. 17 DSGVO)
              </li>
              <li>
                <strong>Einschrankung</strong> der Verarbeitung Ihrer
                personenbezogenen Daten zu verlangen (Art. 18 DSGVO)
              </li>
              <li>
                <strong>Datenubertragbarkeit</strong> -- Ihre Daten in einem
                gangigen Format zu erhalten (Art. 20 DSGVO)
              </li>
              <li>
                <strong>Widerspruch</strong> gegen die Verarbeitung Ihrer
                personenbezogenen Daten einzulegen (Art. 21 DSGVO)
              </li>
            </ul>
            <p className="mt-2">
              Wenn Sie der Auffassung sind, dass die Verarbeitung Ihrer Daten
              gegen das Datenschutzrecht verstosst, haben Sie das Recht, sich bei
              der zustandigen Aufsichtsbehorde zu beschweren.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">7. Datensicherheit</h2>
            <p>
              Wir verwenden innerhalb des Website-Besuchs das verbreitete
              SSL-Verfahren (Secure Socket Layer) in Verbindung mit der jeweils
              hochsten Verschlusselungsstufe, die von Ihrem Browser unterstutzt
              wird. Ob eine einzelne Seite unseres Internetauftrittes
              verschlusselt ubertragen wird, erkennen Sie an der geschlossenen
              Darstellung des Schlusselsymbols in der Adresszeile Ihres Browsers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">8. Anderung dieser Datenschutzerklarung</h2>
            <p>
              Wir behalten uns vor, diese Datenschutzerklarung anzupassen, damit
              sie stets den aktuellen rechtlichen Anforderungen entspricht oder um
              Anderungen unserer Leistungen in der Datenschutzerklarung
              umzusetzen. Fur Ihren erneuten Besuch gilt dann die neue
              Datenschutzerklarung.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-2">9. Fragen zum Datenschutz</h2>
            <p>
              Wenn Sie Fragen zum Datenschutz haben, schreiben Sie uns bitte eine
              E-Mail an: <a href="mailto:kontakt@fintutto.de" className="text-primary-600 hover:underline">kontakt@fintutto.de</a>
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
            <Link href="/impressum" className="hover:text-primary-600 transition-colors">Impressum</Link>
            <Link href="/" className="hover:text-primary-600 transition-colors">Startseite</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
