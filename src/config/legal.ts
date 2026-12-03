/**
 * Business details for the Impressum and the privacy policy.
 *
 * Empty strings are rendered as a visible "[…]" placeholder on the legal
 * pages, so a missing detail is obvious before launch. Fill them in with
 * Angelina's real details. Set `uid` to `null` if the business has no UID
 * (an Einzelunternehmen only gets one when it is in the commercial register
 * or registered for VAT); the line is then left out.
 */
export interface LegalDetails {
  businessName: string
  owner: string
  street: string
  postalCode: string
  city: string
  country: { de: string; en: string }
  email: string
  uid: string | null
}

export const legal: LegalDetails = {
  businessName: 'Forma by Angelina',
  owner: 'Angelina Bogner',
  street: '',
  postalCode: '',
  city: 'Zürich',
  country: { de: 'Schweiz', en: 'Switzerland' },
  email: '',
  uid: '',
}

/** Date shown as "last updated" on the privacy policy (dd.mm.yyyy). */
export const privacyUpdated = new Date(2026, 11, 3)

/** Fields that still need a real value before launch. */
export function missingLegalFields(details: LegalDetails = legal): string[] {
  const missing: string[] = []
  if (!details.street) missing.push('street')
  if (!details.postalCode) missing.push('postalCode')
  if (!details.city) missing.push('city')
  if (!details.email) missing.push('email')
  if (details.uid === '') missing.push('uid')
  return missing
}
