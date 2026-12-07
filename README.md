# GeoAlign Metrology Services

Marketing website for GeoAlign Metrology Services — on-site FARO portable CMM, laser tracker,
3D scanning and dimensional inspection across India.

## Stack

- React 19 + Vite
- React Router
- Tailwind CSS v4
- Lucide icons
- Inter variable font (self-hosted through `@fontsource-variable/inter`)

## Getting started

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

## Project structure

```text
src/
  assets/
    brand/          Brand marks (dark and light variants)
    images/         Inspection photography
  components/
    ui/             Shared design-system primitives
      Button.jsx
      Container.jsx
      Section.jsx
      SectionHeader.jsx
    home/           Homepage-only sections
    Brand.jsx       Logo lockup
    Navbar.jsx
    Footer.jsx
    Hero.jsx
    InquiryForm.jsx Shared quotation form (page + modal)
    QuoteModal.jsx
    ...
  data/
    siteData.js     Navigation, services, equipment, industries, gallery content
  pages/            Route-level pages
  utils/
    whatsapp.js     Contact details and WhatsApp / mailto link builders
  index.css         Theme tokens, base styles, shared field styles
```

## Design system

UI decisions are centralised rather than repeated in components.

- **Tokens** live in `src/index.css` under `@theme` (`navy-*`, `brand-*`, `surface`, `line`).
- **Typography** is Inter with a restrained hierarchy: sentence-case section headings, tight
  tracking, and consistent line heights.
- **Primitives** live in `src/components/ui`:
  - `Button` — primary, secondary, outline, ghost, on-dark, WhatsApp variants.
  - `Section` — consistent vertical rhythm and surface tones.
  - `SectionHeader` — consistent eyebrow, heading, description and action layout.
  - `Container` — one page width and responsive gutter system.
- **Cards** use a 12px radius, subtle border and shadow; buttons use an 8px radius.
- **Forms** share `.field-label` / `.field-control` styles and the `InquiryForm` component so the
  contact page and quote modal stay in sync.

## Updating content

- Business details and phone/email/WhatsApp links: `src/utils/whatsapp.js`.
- Services, equipment, industries and gallery entries: `src/data/siteData.js`.
- Brand marks: replace `src/assets/brand/geoalign-mark.png` and
  `src/assets/brand/geoalign-mark-light.png`.

The quote form does not submit to a backend. It composes a pre-filled WhatsApp or email message
using the contact details in `src/utils/whatsapp.js`.
