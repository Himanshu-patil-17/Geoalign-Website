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
    'On-site FARO Portable CMM inspection, 3D laser scanning, and dimensional verification for automotive, manufacturing, and heavy engineering plants.',
  primaryCta: 'Request a Quote',
  secondaryCta: 'Explore Services',
  image: heroInspectionImg,
  imageAlt:
    'FARO Portable CMM Arm inspecting an automotive body-in-white assembly on an industrial production line',
}

export const ABOUT_DATA = {
  eyebrow: 'Company overview',
  heading: 'On-site metrology built around your shop floor.',
  description:
    'GeoAlign Metrology Services is an industrial metrology provider delivering on-site dimensional inspection, portable CMM probing, 3D laser scanning, and reverse engineering across India.',
  supportingParagraph:
    'Led by proprietor Shriram Sanjay Kadam, we inspect production tooling, fixtures, gauges, and heavy assemblies directly inside your facility so your engineering team can verify geometry without shipping oversized parts off-site.',
  image: metrologyCadWorkshopImg,
  imageAlt:
    'GeoAlign engineer and FARO Portable CMM Arm inspecting machined fixtures alongside CAD inspection software on the shop floor',
}

export const SERVICES_DATA = [
  {
    id: 'fixture-gauge-inspection',
    title: 'Fixture & Gauge Inspection',
    description:
      'Dimensional verification of production tooling on the shop floor to confirm locating accuracy, clamp repeatability, and datum alignment.',
    scopeItems: [
      'Robotic welding fixtures and BIW checking fixtures',
      'Locating pins, datum pads, NC blocks, and hydraulic or pneumatic clamps',
      'Jigs, checking gauges, and periodic fixture re-qualification',
    ],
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
      'Tactile coordinate measurement using articulated FARO Portable CMM Arms directly on machine beds, surface plates, and assembly stations.',
    scopeItems: [
      'On-site FARO articulated CMM arm probing',
      'GD&T evaluation including flatness, perpendicularity, concentricity, and true position',
      'Datum alignment and dimensional checks for machined parts and sub-assemblies',
    ],
    image: faroArmInspectionImg,
    imageAlt:
      'FARO Portable CMM Arm mounted inside an automated robotic welding cell for dimensional inspection',
    imagePosition: 'object-[center_48%]',
    whatsappMessage:
      'Hello GeoAlign Metrology Services, I would like to request a quote for Portable CMM Inspection using a FARO Arm.',
  },
  {
    id: '3d-scanning-reverse-engineering',
    title: '3D Scanning & Reverse Engineering',
    description:
      'Non-contact 3D laser scanning for complex surfaces, CAD-to-part deviation mapping, and digital reconstruction of existing parts or tooling.',
    scopeItems: [
      'High-density 3D laser scanning and point cloud / mesh capture',
      'CAD-to-part colour deviation analysis against nominal geometry',
      'Reverse engineering support for legacy dies, tooling, and cast components',
    ],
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
      'Large-volume measurement using FARO Laser Trackers and portable CMM systems for oversized structures that cannot be moved to a stationary CMM.',
    scopeItems: [
      'Heavy vehicle bodies, chassis frames, and structural weldments',
      'Large machine beds, frames, and multi-station assemblies',
      'In-place geometric alignment and dimensional checks without dismantling',
    ],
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
      'Structured dimensional verification and inspection reporting to support sample sign-off, tooling trials, and production quality reviews.',
    scopeItems: [
      'First Article Inspection (FAI) and sample validation',
      'Structured dimensional reports and GD&T / CAD deviation documentation',
      'On-site measurement support during tooling trials and line commissioning',
    ],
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
      'Articulated coordinate measurement arm for tactile probing and 3D laser scanning directly on machine beds, welding fixtures, and surface plates.',
    highlights: [
      'Shop-floor fixture and tooling probing',
      'GD&T and datum verification',
      'Compact setup in tight production cells',
    ],
    image: faroArmInspectionImg,
    imageAlt:
      'FARO Portable CMM Arm positioned inside an industrial robotic welding line',
    imagePosition: 'object-[center_44%]',
  },
  {
    id: 'faro-laser-tracker',
    category: 'Optical Metrology',
    name: 'FARO Laser Tracker',
    quoteSubject: 'FARO Laser Tracker Inspection',
    description:
      'Long-range optical measurement system for geometric alignment and dimensional inspection of heavy frames and large industrial assemblies.',
    highlights: [
      'Large-volume structural alignment',
      'Heavy machinery and jig verification',
      'On-site measurement of oversized structures',
    ],
    image: laserTrackerInspectionImg,
    imageAlt:
      'Portable laser tracker on a tripod alongside rugged transport cases and inspection workstation in front of a heavy yellow fixture',
    imagePosition: 'object-[center_10%]',
  },
  {
    id: 'cad-metrology-workstation',
    category: 'Software & Analysis',
    name: 'On-Site CAD Workstation',
    quoteSubject: 'CAD-to-Part & GD&T Analysis',
    description:
      'Shop-floor metrology software for real-time datum alignment, GD&T evaluation, and CAD-to-part deviation comparison.',
    highlights: [
      'Direct nominal CAD comparison',
      'Live CAD deviation mapping',
      'Structured dimensional reporting',
    ],
    image: metrologyCadWorkshopImg,
    imageAlt:
      'Metrology workstation running CAD comparison software next to a FARO Portable CMM Arm and machined fixtures',
    imagePosition: 'object-[center_80%]',
  },
]

export const INDUSTRIES_DATA = [
  {
    id: 'automotive',
    name: 'Automotive',
    description:
      'On-site dimensional verification across body shops and assembly lines to maintain panel fitment, welding geometry, and fixture repeatability.',
    applications:
      'BIW panels, chassis sub-assemblies, robotic welding fixtures, and checking gauges.',
    image: componentInspectionImg,
    imageAlt: 'Automotive body-in-white inspection using a FARO Portable CMM Arm',
    imagePosition: 'object-[center_30%]',
  },
  {
    id: 'heavy-engineering',
    name: 'Heavy Engineering',
    description:
      'Large-volume optical and portable CMM measurement for oversized fabrications that cannot be shifted to a stationary inspection room.',
    applications:
      'Structural frames, heavy weldments, machine beds, and large industrial assemblies.',
    image: laserTrackerInspectionImg,
    imageAlt: 'Laser tracker setup measuring a heavy yellow industrial frame',
    imagePosition: 'object-[center_34%]',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    description:
      'Shop-floor dimensional checks and First Article Inspection to verify machined geometry and support production consistency.',
    applications:
      'Precision machined components, production jigs, holding fixtures, and batch sample checks.',
    image: metrologyCadWorkshopImg,
    imageAlt: 'Shop-floor metrology inspection of precision machined components',
    imagePosition: 'object-[center_58%]',
  },
  {
    id: 'industrial-automation',
    name: 'Industrial Automation',
    description:
      'Positional and geometric alignment for automated cells and transfer equipment during installation, modification, or maintenance.',
    applications:
      'Robotic welding cells, automated assembly stations, transfer lines, and end-of-arm tooling.',
    image: automationInspectionImg,
    imageAlt: 'Robotic welding automation cell undergoing FARO CMM verification',
    imagePosition: 'object-[center_45%]',
  },
  {
    id: 'tool-and-die',
    name: 'Tool & Die',
    description:
      'Surface scanning and tactile probing to verify tooling geometry, clamp positions, and CAD conformity prior to production trials.',
    applications:
      'Stamping dies, moulds, locating pins, pneumatic clamps, and custom checking fixtures.',
    image: fixtureInspectionImg,
    imageAlt: 'Precision checking fixture with yellow clamps inspected by portable CMM',
    imagePosition: 'object-[center_44%]',
  },
  {
    id: 'foundry',
    name: 'Foundry',
    description:
      '3D laser scanning and CAD comparison to evaluate casting profiles, check machining stock allowances, and reconstruct worn tooling.',
    applications:
      'Raw and machined castings, pattern verification, machining allowances, and reverse engineering.',
    image: foundryInspectionImg,
    imageAlt: 'Cast and machined metallic components staged on a surface plate for inspection',
    imagePosition: 'object-center',
  },
]

export const ONSITE_HIGHLIGHTS = [
  {
    title: 'On-Site Inspection',
    description:
      'Measurement performed directly on your shop floor, assembly line, or fixture bay without shipping tooling or heavy parts off-site.',
  },
  {
    title: 'Portable Measurement Equipment',
    description:
      'FARO Portable CMM Arms and Laser Trackers transported directly to your plant alongside shop-floor CAD workstations.',
  },
  {
    title: 'Pan India Service Coverage',
    description:
      'Supporting automotive, manufacturing, tool & die, foundry, and heavy engineering facilities across India.',
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'gallery-biw-line',
    category: 'Automotive Inspection',
    title: 'Body-in-White & Line Measurement',
    caption:
      'Representative setup showing a FARO Portable CMM Arm positioned beside an automotive assembly line for body-in-white dimensional verification.',
    image: heroInspectionImg,
    imageAlt: 'FARO Portable CMM Arm inspecting a vehicle body-in-white assembly',
    imagePosition: 'object-[55%_48%]',
  },
  {
    id: 'gallery-robotic-cell',
    category: 'Automotive Inspection',
    title: 'Robotic Welding Cell Inspection',
    caption:
      'FARO Portable CMM Arm positioned inside a robotic welding cell to demonstrate fixture geometry and datum alignment checks.',
    image: faroArmInspectionImg,
    imageAlt: 'FARO Portable CMM Arm in a robotic welding production cell',
    imagePosition: 'object-[center_48%]',
  },
  {
    id: 'gallery-checking-fixture',
    category: 'Fixture & Gauge Metrology',
    title: 'Welding & Clamping Fixture Probing',
    caption:
      'Tactile probing setup for pneumatic clamps, locating pins, and datum blocks on an industrial welding fixture.',
    image: fixtureInspectionImg,
    imageAlt: 'Yellow and white welding fixture under FARO CMM arm inspection',
    imagePosition: 'object-[center_32%]',
  },
  {
    id: 'gallery-cad-verification',
    category: 'Fixture & Gauge Metrology',
    title: 'CAD-to-Part & Fixture Verification',
    caption:
      'Shop-floor metrology station pairing a FARO Portable CMM Arm with live CAD comparison software for machined fixtures.',
    image: metrologyCadWorkshopImg,
    imageAlt: 'Metrology workstation with FARO arm and CAD comparison software on shop floor',
    imagePosition: 'object-[center_80%]',
  },
  {
    id: 'gallery-laser-tracker',
    category: 'Heavy & Component Inspection',
    title: 'Large-Volume Laser Tracker Alignment',
    caption:
      'Portable laser tracker setup for inspecting heavy structural tooling and multi-axis assembly frames.',
    image: laserTrackerInspectionImg,
    imageAlt: 'Laser tracker inspecting a large heavy engineering yellow fixture',
    imagePosition: 'object-[center_10%]',
  },
  {
    id: 'gallery-biw-tripod',
    category: 'Heavy & Component Inspection',
    title: 'Tripod CMM Body & Chassis Inspection',
    caption:
      'Tripod-mounted FARO Portable CMM Arm inspecting vehicle body-in-white panels and structural assemblies on the shop floor.',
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
  { label: 'Quality & Dimensional Verification', serviceId: 'quality-dimensional-verification' },
]
