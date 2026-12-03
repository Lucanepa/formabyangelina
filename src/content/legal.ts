import type { Language } from '@/i18n'

/**
 * Text of the Impressum and the privacy policy, German and English.
 *
 * Placeholders in curly braces ({owner}, {street}, {email}, …) are filled from
 * `src/config/legal.ts` by `LegalPage`. Missing values show up as a visible
 * "[…]" marker. URLs in a paragraph are turned into links.
 *
 * This is a starting point written for a Swiss sole proprietorship under the
 * revised Data Protection Act (revDSG/nDSG). Have it checked before launch,
 * and update it when a new service (analytics, newsletter, …) is added.
 */
export type Block =
  | string
  | { lines: string[] }
  | { list: string[] }

export interface LegalSection {
  heading: string
  blocks: Block[]
}

export interface LegalDoc {
  title: string
  /** Shown under the title, e.g. the "last updated" date. */
  meta?: string
  sections: LegalSection[]
}

export type LegalDocId = 'impressum' | 'privacy'

const addressLines = ['{business}', '{owner}', '{street}', '{postalCode} {city}', '{country}']

const de: Record<LegalDocId, LegalDoc> = {
  impressum: {
    title: 'Impressum',
    sections: [
      {
        heading: 'Anbieterin',
        blocks: [{ lines: addressLines }, 'Einzelunternehmen, Inhaberin {owner}'],
      },
      {
        heading: 'Kontakt',
        blocks: ['E-Mail: {email}', 'Termine buchst du online über die Buchungsseite.'],
      },
      {
        heading: 'Unternehmens-Identifikationsnummer',
        blocks: ['UID: {uid}'],
      },
      {
        heading: 'Haftung für Inhalte und Links',
        blocks: [
          'Die Inhalte dieser Website werden sorgfältig erstellt. Für ihre Richtigkeit, Vollständigkeit und Aktualität wird keine Gewähr übernommen. Die Angebote auf dieser Website ersetzen keine ärztliche Abklärung oder Behandlung.',
          'Für die Inhalte verlinkter Websites sind ausschliesslich deren Betreiber verantwortlich.',
        ],
      },
      {
        heading: 'Urheberrecht',
        blocks: [
          'Texte, Bilder und Logo dieser Website gehören {business}. Für eine Verwendung ausserhalb dieser Website braucht es eine schriftliche Zustimmung.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Datenschutzerklärung',
    meta: 'Stand: {updated}',
    sections: [
      {
        heading: 'Verantwortliche Stelle',
        blocks: [
          'Diese Datenschutzerklärung beschreibt, welche Personendaten {business} bearbeitet, wenn du diese Website besuchst, einen Termin buchst oder bezahlst. Sie richtet sich nach dem Schweizer Datenschutzgesetz (DSG).',
          { lines: addressLines },
          'E-Mail: {email}',
        ],
      },
      {
        heading: 'Besuch der Website',
        blocks: [
          'Die Website wird über Cloudflare (Cloudflare, Inc., USA) ausgeliefert. Beim Aufruf bearbeitet Cloudflare technische Daten wie IP-Adresse, Zeitpunkt, aufgerufene Seite und Browsertyp, um die Seite auszuliefern und vor Angriffen zu schützen.',
          'Die Website setzt keine Analyse- oder Werbe-Tools ein. Sie speichert in deinem Browser (localStorage) nur, ob du die helle oder dunkle Ansicht und Deutsch oder Englisch gewählt hast. Die Schriften liegen auf dem eigenen Server; es werden keine Schriften von Drittanbietern geladen.',
        ],
      },
      {
        heading: 'Terminbuchung',
        blocks: [
          'Der Buchungskalender stammt von Cal.com (Cal.com, Inc., USA) und wird über die EU-Instanz cal.eu eingebunden. Wenn du einen Termin buchst, gibst du dort Name, E-Mail-Adresse, Zeitpunkt und allenfalls eine Notiz an. Diese Daten werden verwendet, um den Termin zu bestätigen, durchzuführen und bei Bedarf zu verschieben. Cal.com kann für die Buchung technisch notwendige Cookies setzen.',
          'Datenschutzerklärung von Cal.com: https://cal.com/privacy',
        ],
      },
      {
        heading: 'Zahlungen',
        blocks: [
          'Online-Zahlungen per Karte oder TWINT laufen über Stripe (Stripe Payments Europe, Ltd., Irland). Stripe erhält dafür Name, E-Mail-Adresse, Betrag und Zahlungsdaten. {business} sieht keine vollständigen Kartendaten.',
          'Datenschutzerklärung von Stripe: https://stripe.com/ch/privacy',
        ],
      },
      {
        heading: 'Angaben zur Gesundheit',
        blocks: [
          'Angaben zu Beschwerden, Verletzungen oder Medikamenten, die du für das Training machst, sind besonders schützenswerte Personendaten. Sie werden nur für die Planung und Durchführung deiner Sessions verwendet und nicht an Dritte weitergegeben, ausser du stimmst ausdrücklich zu.',
        ],
      },
      {
        heading: 'Kontakt per E-Mail',
        blocks: [
          'Wenn du per E-Mail schreibst, werden deine Nachricht und deine Kontaktdaten gespeichert, um deine Anfrage zu beantworten.',
        ],
      },
      {
        heading: 'Bekanntgabe ins Ausland',
        blocks: [
          'Cloudflare, Cal.com und Stripe können Daten auch in den USA oder anderen Ländern bearbeiten. Wo ein Land keinen angemessenen Datenschutz bietet, stützt sich die Übermittlung auf die Standardvertragsklauseln oder die Zertifizierung des jeweiligen Anbieters unter dem Swiss-U.S. Data Privacy Framework.',
        ],
      },
      {
        heading: 'Aufbewahrung',
        blocks: [
          'Personendaten werden gelöscht, sobald sie für den Zweck nicht mehr nötig sind. Buchhaltungsunterlagen wie Quittungen werden während der gesetzlichen Frist von zehn Jahren aufbewahrt.',
        ],
      },
      {
        heading: 'Deine Rechte',
        blocks: [
          'Du kannst Auskunft über deine Daten verlangen und sie berichtigen, löschen oder herausgeben lassen. Du kannst auch der Bearbeitung widersprechen. Schreib dafür an {email}.',
          'Du hast zudem das Recht, dich beim Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) zu beschweren: https://www.edoeb.admin.ch',
        ],
      },
    ],
  },
}

const en: Record<LegalDocId, LegalDoc> = {
  impressum: {
    title: 'Legal notice',
    sections: [
      {
        heading: 'Provider',
        blocks: [{ lines: addressLines }, 'Sole proprietorship, owner {owner}'],
      },
      {
        heading: 'Contact',
        blocks: ['Email: {email}', 'Sessions are booked online on the booking page.'],
      },
      {
        heading: 'Business identification number',
        blocks: ['UID: {uid}'],
      },
      {
        heading: 'Liability for content and links',
        blocks: [
          'The content of this website is prepared with care. No guarantee is given that it is correct, complete or up to date. The services on this website do not replace a medical assessment or treatment.',
          'The operators of linked websites are solely responsible for their content.',
        ],
      },
      {
        heading: 'Copyright',
        blocks: [
          'The texts, images and logo on this website belong to {business}. Any use outside this website requires written permission.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy policy',
    meta: 'Last updated: {updated}',
    sections: [
      {
        heading: 'Controller',
        blocks: [
          'This privacy policy explains which personal data {business} processes when you visit this website, book a session or pay. It follows the Swiss Federal Act on Data Protection (FADP).',
          { lines: addressLines },
          'Email: {email}',
        ],
      },
      {
        heading: 'Visiting the website',
        blocks: [
          'The website is delivered through Cloudflare (Cloudflare, Inc., USA). When you open a page, Cloudflare processes technical data such as your IP address, the time, the page requested and your browser type, in order to deliver the page and protect it against attacks.',
          'The website uses no analytics or advertising tools. It only stores in your browser (localStorage) whether you chose the light or dark view and German or English. Fonts are served from the site itself; no fonts are loaded from third parties.',
        ],
      },
      {
        heading: 'Booking a session',
        blocks: [
          'The booking calendar is provided by Cal.com (Cal.com, Inc., USA) through its EU instance, cal.eu. When you book, you enter your name, email address, the time and, if you like, a note. This data is used to confirm, run and, if needed, reschedule the session. Cal.com may set cookies that the booking needs to work.',
          'Cal.com privacy policy: https://cal.com/privacy',
        ],
      },
      {
        heading: 'Payments',
        blocks: [
          'Online payments by card or TWINT are processed by Stripe (Stripe Payments Europe, Ltd., Ireland). Stripe receives your name, email address, the amount and your payment details. {business} does not see full card details.',
          'Stripe privacy policy: https://stripe.com/ch/privacy',
        ],
      },
      {
        heading: 'Health information',
        blocks: [
          'Information you share about symptoms, injuries or medication for your training is sensitive personal data. It is used only to plan and run your sessions and is not passed on to third parties unless you explicitly agree.',
        ],
      },
      {
        heading: 'Contact by email',
        blocks: [
          'If you write an email, your message and contact details are stored in order to answer your request.',
        ],
      },
      {
        heading: 'Transfers abroad',
        blocks: [
          'Cloudflare, Cal.com and Stripe may also process data in the USA or other countries. Where a country does not offer adequate data protection, the transfer relies on standard contractual clauses or on the provider’s certification under the Swiss-U.S. Data Privacy Framework.',
        ],
      },
      {
        heading: 'Retention',
        blocks: [
          'Personal data is deleted once it is no longer needed for its purpose. Accounting records such as receipts are kept for the statutory period of ten years.',
        ],
      },
      {
        heading: 'Your rights',
        blocks: [
          'You can ask what data is held about you and have it corrected, deleted or handed over to you. You can also object to the processing. To do so, write to {email}.',
          'You also have the right to complain to the Federal Data Protection and Information Commissioner (FDPIC): https://www.edoeb.admin.ch',
        ],
      },
    ],
  },
}

export const legalDocs: Record<Language, Record<LegalDocId, LegalDoc>> = { de, en }
