import WhatsAppIcon from './WhatsAppIcon'
import { buildWhatsAppUrl } from '../utils/whatsapp'

export default function WhatsAppButton() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello GeoAlign Metrology Services, I would like to enquire about on-site dimensional inspection services.'
  )

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with GeoAlign Metrology Services on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-700 text-white shadow-md transition-all hover:bg-green-800 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
    </a>
  )
}
