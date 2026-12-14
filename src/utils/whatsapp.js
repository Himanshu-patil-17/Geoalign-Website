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
  const query = []
  if (subject) query.push(`subject=${encodeURIComponent(subject)}`)
  if (body) query.push(`body=${encodeURIComponent(body)}`)
  return query.length
    ? `mailto:${CONTACT_INFO.email}?${query.join('&')}`
    : `mailto:${CONTACT_INFO.email}`
}
