import heroInspectionImg from '../assets/images/hero-inspection.jpg'
import fixtureInspectionImg from '../assets/images/fixture-inspection.jpg'
import faroArmInspectionImg from '../assets/images/faro-arm-inspection.jpg'
import scanningReverseImg from '../assets/images/scanning-reverse-engineering.jpg'
import componentInspectionImg from '../assets/images/component-inspection.jpg'
import qualityVerificationImg from '../assets/images/quality-verification.jpg'
import metrologyCadWorkshopImg from '../assets/images/metrology-cad-workshop.jpg'
import laserTrackerInspectionImg from '../assets/images/laser-tracker-inspection.jpg'
import automationInspectionImg from '../assets/images/automation-inspection.jpg'
import foundryInspectionImg from '../assets/images/foundry-inspection.jpg'

export const NAV_LINKS = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about' },
  { label: 'Services', route: '/services' },
  { label: 'Industries', route: '/industries' },
  { label: 'Projects', route: '/projects' },
  { label: 'Contact', route: '/contact' },
]

export const HERO_DATA = {
  eyebrow: 'Precision engineering | On-site inspection',
  headingLine1: 'Precision Measurement.',
  headingLine2: 'Engineered Confidence.',
  description:
    'Advanced FARO CMM inspection, 3D measurement and dimensional verification solutions for automotive, manufacturing and heavy engineering industries.',
  primaryCta: 'Request a quote',
  secondaryCta: 'Explore our services',
  supportingText: 'On-Site Inspection | Pan India Service Coverage',
  image: heroInspectionImg,
  imageAlt:
    'FARO Portable CMM Arm inspecting an automotive body-in-white assembly on an industrial production line',
}

export const ABOUT_DATA = {
  eyebrow: 'Company overview',
  heading: 'Precision that supports better manufacturing.',
  description:
    'GeoAlign Metrology Services provides specialized on-site measurement, portable CMM inspection, 3D laser scanning and reverse engineering solutions. We help manufacturing and engineering organizations verify dimensional accuracy, inspect complex assemblies and maintain quality standards.',
  supportingParagraph:
    'Supported by experienced metrology engineers and portable FARO measurement systems, our team evaluates components, welding fixtures, checking gauges and heavy assemblies directly within your production environment—minimizing part handling and supporting timely engineering decisions.',
  image: metrologyCadWorkshopImg,
  imageAlt:
    'GeoAlign engineer and FARO Portable CMM Arm inspecting machined fixtures alongside CAD inspection software on the shop floor',
}

export const SERVICES_DATA = [
  {
    id: 'fixture-gauge-inspection',
    title: 'Fixture & Gauge Inspection',
    description:
      'Inspection of robotic welding fixtures, BIW checking fixtures, jigs, gauges and hydraulic clamping fixtures.',
    focusPoints: ['Welding & BIW checking fixtures', 'Jigs, clamps & datum pins'],
    image: fixtureInspectionImg,
    imageAlt:
      'FARO Portable CMM Arm probing locating clamps on a yellow and white industrial welding fixture',
    imagePosition: 'object-[center_32%]',
    whatsappMessage:
      'Hello GeoAlign Metrology Services, I would like to request a quote for Fixture & Gauge Inspection services.',
  },
  {
    id: 'portable-cmm-inspection',
    title: 'Portable CMM Inspection',
    description:
      'FARO portable CMM arm inspection, dimensional verification and GD&T measurement.',
    focusPoints: ['Articulated arm probing', 'GD&T & datum verification'],
    image: faroArmInspectionImg,
    imageAlt:
      'FARO Quantum Portable CMM Arm mounted inside an automated robotic welding cell for dimensional inspection',
    imagePosition: 'object-[center_48%]',
    whatsappMessage:
      'Hello GeoAlign Metrology Services, I would like to request a quote for Portable CMM Inspection using a FARO Arm.',
  },
  {
    id: '3d-scanning-reverse-engineering',
    title: '3D Scanning & Reverse Engineering',
    description:
      '3D laser scanning, CAD-to-part comparison and reverse engineering solutions.',
    focusPoints: ['Point cloud & mesh capture', 'CAD deviation mapping'],
    image: scanningReverseImg,
    imageAlt:
      'FARO Portable CMM system paired with CAD inspection software and machined aluminum tooling on a cast-iron surface table',
    imagePosition: 'object-[center_78%]',
    whatsappMessage:
      'Hello GeoAlign Metrology Services, I would like to request a quote for 3D Scanning & Reverse Engineering services.',
  },
  {
    id: 'heavy-component-inspection',
    title: 'Heavy Component Inspection',
    description:
      'Large-volume measurement and geometric inspection of heavy vehicle bodies, chassis and complex assemblies.',
    focusPoints: ['Vehicle bodies & chassis', 'Large-scale structural assemblies'],
    image: componentInspectionImg,
    imageAlt:
      'Portable FARO measurement arm positioned on a blue tripod measuring a vehicle body-in-white assembly',
    imagePosition: 'object-[center_36%]',
    whatsappMessage:
      'Hello GeoAlign Metrology Services, I would like to request a quote for Heavy Component Inspection services.',
  },
  {
    id: 'quality-dimensional-verification',
    title: 'Quality & Dimensional Verification',
    description:
      'Dimensional inspection, First Article Inspection and quality documentation capabilities.',
    focusPoints: ['First Article Inspection', 'Clear dimensional reporting'],
    image: qualityVerificationImg,
    imageAlt:
      'Portable laser tracker and metrology laptop inspecting a heavy yellow industrial fixture assembly',
    imagePosition: 'object-[center_12%]',
    whatsappMessage:
      'Hello GeoAlign Metrology Services, I would like to request a quote for Quality & Dimensional Verification services.',
  },
]

export const EQUIPMENT_DATA = [
  {
    id: 'faro-portable-cmm-arm',
    category: 'Articulated CMM',
    name: 'FARO Portable CMM Arm',
    quoteSubject: 'FARO Portable CMM Arm Inspection',
    description:
      'Tactile probing and 3D laser scanning directly on machine beds, welding fixtures and surface plates.',
    highlights: [
      'Shop-floor fixture & tooling checks',
      'GD&T & datum verification',
      'Compact setup in tight bays',
    ],
    image: faroArmInspectionImg,
    imageAlt:
      'FARO Portable CMM Arm positioned inside an industrial robotic welding line',
    imagePosition: 'object-[center_44%]',
    whatsappMessage:
      'Hello GeoAlign Metrology Services, I would like to learn more about FARO Portable CMM Arm inspection services.',
  },
  {
    id: 'faro-laser-tracker',
    category: 'Optical Metrology',
    name: 'FARO Laser Tracker',
    quoteSubject: 'FARO Laser Tracker Inspection',
    description:
      'Long-range dimensional measurement and geometric alignment for heavy frames and large assemblies.',
    highlights: [
      'Large-volume structural alignment',
      'Heavy machinery & jig verification',
      'Rapid on-site oversized inspection',
    ],
    image: laserTrackerInspectionImg,
    imageAlt:
      'Portable laser tracker on a tripod alongside rugged transport cases and inspection workstation in front of a heavy yellow fixture',
    imagePosition: 'object-[center_10%]',
    whatsappMessage:
      'Hello GeoAlign Metrology Services, I would like to learn more about FARO Laser Tracker measurement services.',
  },
  {
    id: 'cad-metrology-workstation',
    category: 'Software & Analysis',
    name: 'On-Site CAD Workstation',
    quoteSubject: 'CAD-to-Part & GD&T Analysis',
    description:
      'Real-time datum alignment, GD&T evaluation and CAD-to-part deviation comparison right on the shop floor.',
    highlights: [
      'Direct CAD model comparison',
      'Immediate deviation identification',
      'Structured inspection reporting',
    ],
    image: metrologyCadWorkshopImg,
    imageAlt:
      'Metrology workstation running CAD comparison software next to a FARO Portable CMM Arm and machined fixtures',
    imagePosition: 'object-[center_80%]',
    whatsappMessage:
      'Hello GeoAlign Metrology Services, I would like to enquire about on-site CAD-to-part inspection and dimensional reporting.',
  },
]

export const INDUSTRIES_DATA = [
  {
    id: 'automotive',
    name: 'Automotive',
    description:
      'Dimensional validation for BIW panels, chassis sub-assemblies, welding fixtures and checking gauges.',
    image: componentInspectionImg,
    imageAlt: 'Automotive body-in-white inspection using a FARO Portable CMM Arm',
    imagePosition: 'object-[center_30%]',
  },
  {
    id: 'heavy-engineering',
    name: 'Heavy Engineering',
    description:
      'Large-volume geometric measurement and alignment for structural frames, heavy weldments and large assemblies.',
    image: laserTrackerInspectionImg,
    imageAlt: 'Laser tracker setup measuring a heavy yellow industrial frame',
    imagePosition: 'object-[center_34%]',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    description:
      'In-process dimensional inspection, First Article verification and production quality support.',
    image: metrologyCadWorkshopImg,
    imageAlt: 'Shop-floor metrology inspection of precision machined components',
    imagePosition: 'object-[center_58%]',
  },
  {
    id: 'industrial-automation',
    name: 'Industrial Automation',
    description:
      'Alignment and positional verification for robotic welding cells, automated assembly lines and transfer tooling.',
    image: automationInspectionImg,
    imageAlt: 'Robotic welding automation cell undergoing FARO CMM verification',
    imagePosition: 'object-[center_45%]',
  },
  {
    id: 'tool-and-die',
    name: 'Tool & Die',
    description:
      'Precision measurement of stamping dies, moulds, jigs, pneumatic clamps and custom checking fixtures.',
    image: fixtureInspectionImg,
    imageAlt: 'Precision checking fixture with yellow clamps inspected by portable CMM',
    imagePosition: 'object-[center_44%]',
  },
  {
    id: 'foundry',
    name: 'Foundry',
    description:
      '3D scanning, casting dimensional checks, machining allowance verification and reverse engineering support.',
    image: foundryInspectionImg,
    imageAlt: 'Cast and machined metallic components staged on a surface plate for inspection',
    imagePosition: 'object-center',
  },
]

export const ONSITE_HIGHLIGHTS = [
  {
    title: 'On-Site Inspection',
    description:
      'Measurement performed directly on your shop floor, assembly line or fixture bay without halting logistics to ship parts off-site.',
  },
  {
    title: 'Portable Measurement Equipment',
    description:
      'FARO Portable CMM Arms and Laser Trackers transported directly to your plant with calibrated metrology workstations.',
  },
  {
    title: 'Pan India Service Coverage',
    description:
      'Supporting automotive OEMs, Tier-1 suppliers, tooling builders and heavy manufacturing facilities across India.',
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'gallery-biw-line',
    category: 'Automotive Inspection',
    title: 'Body-in-White & Line Measurement',
    caption:
      'On-site FARO Portable CMM Arm positioned on an automotive assembly line for body-in-white dimensional verification.',
    image: heroInspectionImg,
    imageAlt: 'FARO Portable CMM Arm inspecting a vehicle body-in-white assembly',
    imagePosition: 'object-[55%_48%]',
  },
  {
    id: 'gallery-robotic-cell',
    category: 'Automotive Inspection',
    title: 'Robotic Welding Cell Inspection',
    caption:
      'FARO Quantum articulated CMM arm deployed between robotic welding stations to verify fixture geometry and datum alignment.',
    image: faroArmInspectionImg,
    imageAlt: 'FARO Quantum Portable CMM Arm in a robotic welding production cell',
    imagePosition: 'object-[center_48%]',
  },
  {
    id: 'gallery-checking-fixture',
    category: 'Fixture & Gauge Metrology',
    title: 'Welding & Clamping Fixture Probing',
    caption:
      'Point-by-point probing of pneumatic clamps, locating pins and datum blocks on an industrial welding fixture.',
    image: fixtureInspectionImg,
    imageAlt: 'Yellow and white welding fixture under FARO CMM arm inspection',
    imagePosition: 'object-[center_32%]',
  },
  {
    id: 'gallery-cad-verification',
    category: 'Fixture & Gauge Metrology',
    title: 'CAD-to-Part & Fixture Verification',
    caption:
      'Shop-floor metrology station pairing a FARO Portable CMM Arm with live CAD comparison software for machined aluminum fixtures.',
    image: metrologyCadWorkshopImg,
    imageAlt: 'Metrology workstation with FARO arm and CAD comparison software on shop floor',
    imagePosition: 'object-[center_80%]',
  },
  {
    id: 'gallery-laser-tracker',
    category: 'Heavy & Component Inspection',
    title: 'Large-Volume Laser Tracker Alignment',
    caption:
      'Portable laser tracker station inspecting heavy structural yellow tooling and multi-axis assembly frames.',
    image: laserTrackerInspectionImg,
    imageAlt: 'Laser tracker inspecting a large heavy engineering yellow fixture',
    imagePosition: 'object-[center_10%]',
  },
  {
    id: 'gallery-biw-tripod',
    category: 'Heavy & Component Inspection',
    title: 'Tripod CMM Body & Chassis Inspection',
    caption:
      'Tripod-mounted FARO Portable CMM Arm inspecting vehicle body-in-white panels and structural assemblies directly on the shop floor.',
    image: componentInspectionImg,
    imageAlt: 'Portable FARO measurement arm on a tripod measuring a vehicle body-in-white assembly',
    imagePosition: 'object-[center_36%]',
  },
]

export const FOOTER_SERVICES = [
  { label: 'Portable CMM Inspection', serviceId: 'portable-cmm-inspection' },
  { label: '3D Laser Scanning', serviceId: '3d-scanning-reverse-engineering' },
  { label: 'Fixture & Gauge Inspection', serviceId: 'fixture-gauge-inspection' },
  { label: 'Heavy Component Inspection', serviceId: 'heavy-component-inspection' },
  { label: 'Reverse Engineering', serviceId: '3d-scanning-reverse-engineering' },
]
