export const CONTACT_INFO = {
  companyName: 'GeoAlign Metrology Services',
  owner: 'Shriram Sanjay Kadam',
  primaryPhone: '+91 8378027894',
  primaryPhoneHref: 'tel:+918378027894',
  secondaryPhone: '+91 9096916270',
  secondaryPhoneHref: 'tel:+919096916270',
  whatsappNumber: '918378027894',
  email: 'geoalign.metrology@gmail.com',
  emailHref: 'mailto:geoalign.metrology@gmail.com',
  workingDays: 'Monday to Saturday',
  coverage: 'Pan India',
}

export function buildWhatsAppUrl(message) {
  const defaultMsg =
    'Hello GeoAlign Metrology Services, I would like to discuss an on-site dimensional inspection requirement and request a quotation.'
  const text = encodeURIComponent(message || defaultMsg)
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${text}`
}

export function buildMailtoUrl({ subject, body }) {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  return `mailto:${CONTACT_INFO.email}?${params.toString()}`
}
