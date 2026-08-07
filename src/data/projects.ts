import type { Project } from "@/types"

export const projects: Project[] = [
  {
    slug: "kizilay-camp",
    projectNumber: "01",
    title: "Kızılay Camp Area",
    shortTitle: "Kızılay Camp",
    englishTitle: "Kızılay Camp Area Landscape Design",
    category: "Recreation & Camp",
    academicLabel: "Landscape Design Project",
    year: 2026,
    location: "Gevaş, Van, Türkiye",
    area: "9 hectares / 90,000 m²",
    heroSubtitle: "A coastal camp landscape integrating tourism, recreation and community on the Lake Van shoreline",
    shortDescription:
      "Kızılay Camp Area is a 9-hectare academic landscape architecture project on the shore of Lake Van in Gevaş, combining hotel, bungalow, caravan and tent accommodation with sports, recreation and social functions through a coordinated coastal landscape plan.",
    fullDescription:
      "The Kızılay Camp Area is a 9-hectare academic landscape architecture project located on the shore of Lake Van in Gevaş. Developed to meet tourism, accommodation, recreation and commercial needs, the project brings together hotel, bungalow, caravan and tent camping areas with a café and social square, children's playgrounds, a skate park, sports areas, beach recreation, walking routes and coastal open spaces. The concept development, planning, design, 3D modeling, visualization and presentation processes were completed by Emirhan Yalçın during university education.",
    conceptTitle: "Living Topography",
    conceptDescription:
      "The design concept draws from the natural topography of the site, creating fluid connections between built structures and open terrain. The landscape is structured to follow existing contours, blending accommodation, recreation and social spaces. Lake Van acts as a defining visual and environmental element that links each programmatic zone.",
    role: ["Landscape Architect", "Concept Design", "3D Modeling", "Visualization", "Presentation Design"],
    software: ["SketchUp", "Lumion", "AutoCAD", "Photoshop"],
    services: [
      "Landscape Architecture",
      "Master Planning",
      "Recreational Design",
      "Planting Design",
    ],
    heroImage: "/images/kizilay-camp/hero-render.jpg",
    heroAlt: "Kızılay Camp Area — Aerial render showing the full camp landscape with hotel, bungalows, sports areas and the Lake Van shoreline",
    masterplanImage: "/images/kizilay-camp/masterplan.jpg",
    masterplanTitle: "Master Plan",
    masterplanDescription:
      "The master plan is organized around a clear network of pedestrian and vehicle routes. The intersections of these movement axes connect accommodation, recreation, sports and social functions while maintaining visual continuity with the Lake Van shoreline. The layout distributes the hotel, bungalows, caravan area, tent area, café, sports areas, playgrounds and beach access within a coordinated site-wide framework.",
    masterplanAlt: "Kızılay Camp Area Master Plan diagram showing zone distribution across the 90,000 m² site",
    facts: [
      { label: "Area", value: "9 hectares / 90,000 m²" },
      { label: "Location", value: "Gevaş, Van, Türkiye" },
      { label: "Year", value: "2026" },
      { label: "Project Type", value: "Academic Landscape Architecture Project" },
      { label: "Bungalows", value: "20 Units" },
      { label: "Sports Fields", value: "5" },
      { label: "Tree Species", value: "41" },
    ],
    highlights: [
      "Hotel accommodation integrated into the camp landscape",
      "Camp and caravan areas with flexible overnight capacity",
      "Bungalow units woven into native vegetation and terrain contours",
      "Children's playground and skate park for active recreation",
      "Beach volleyball and beach football zones along the shoreline",
      "Basketball and volleyball courts with hardscaped social edges",
      "Full-size football pitch with natural grass surface",
      "Walking routes and promenade paths across the site",
      "Beach recreation areas with direct access to the Van Lake shoreline",
      "Coastal landscape design supporting year-round leisure and tourism",
      "Café and social square as a community gathering hub",
      "Tourism-oriented planning with seasonal event capacity",
      "Night atmosphere enhanced with warm landscape lighting",
    ],
    gallery: [
      {
        src: "/images/kizilay-camp/masterplan.jpg",
        alt: "Kızılay Camp Master Plan — Full site schematic",
        title: "Master Plan",
        description:
          "The master plan showing the strategic distribution of accommodation, recreation, sports and social zones, organized around a clear network of pedestrian and vehicle circulation routes across the site.",
        layout: "wide",
      },
      {
        src: "/images/kizilay-camp/night-view.jpg",
        alt: "Kızılay Camp — Night-time aerial view with landscape lighting",
        title: "Night Atmosphere",
        description:
          "Night-time perspective revealing the warm lighting strategy. Bungalows and hotel structures glow softly across the landscape while pathways guide movement through illuminated corridors.",
        layout: "wide",
      },
      {
        src: "/images/kizilay-camp/social-area.jpg",
        alt: "Kızılay Camp Social Area — café, square, skate park and children's playground",
        title: "Café and Social Square",
        description:
          "The social area is centred on the café and main square. Nearby caravan accommodation, the skate park, children's playgrounds and seating areas beneath existing trees create a connected recreational hub.",
        layout: "standard",
      },
      {
        src: "/images/kizilay-camp/camp-houses.jpg",
        alt: "Kızılay Camp Bungalows — accommodation units integrated into the landscape with Lake Van views",
        title: "Bungalows",
        description:
          "Twenty bungalow units are integrated into the landscape and oriented toward Lake Van views. Their outdoor terraces extend the accommodation experience into the surrounding green space while remaining connected to the main walking routes.",
        layout: "standard",
      },
      {
        src: "/images/kizilay-camp/sports-area.jpg",
        alt: "Kızılay Camp Sports Area — football pitch, basketball court and volleyball",
        title: "Sports Area",
        description:
          "The sports area brings together football, basketball, volleyball, beach volleyball and beach football functions. Spectator seating, pedestrian routes and coastal landscape elements support both active recreation and social use.",
        layout: "standard",
      },
      {
        src: "/images/kizilay-camp/water-feature.jpg",
        alt: "Kızılay Camp Lakefront — coastal edge with pedestrian walkways and beach access along Lake Van",
        title: "Lakefront & Coastal Edge",
        description:
          "The lakefront zone provides pedestrian access along the Lake Van shoreline. Coastal walkways and viewing points create a sequence of open spaces connecting the beach recreation area with the wider camp landscape.",
        layout: "wide",
      },
      {
        src: "/images/kizilay-camp/festival-area.jpg",
        alt: "Kızılay Camp Caravan Camping Area — organized caravan accommodation with service areas and nearby play spaces",
        title: "Caravan Camping Area",
        description:
          "The caravan camping area provides organized accommodation and service spaces for visitors, with nearby children's play areas and direct connections to the project's social and pedestrian network.",
        layout: "wide",
      },
    ],
    presentationBoard: {
      src: "/images/kizilay-camp/presentation-board.webp",
      title: "Presentation Board",
      description:
        "The project presentation board summarizes the core design strategies, spatial diagrams and material palette used throughout the Kızılay Camp landscape.",
    },
    // pdfFile temporarily disabled — the PDF is not currently deployed
    // pdfFile: "/documents/kizilay-camp-presentation.pdf",
    nextProject: {
      slug: "80s-coastal-park",
      title: "80s Coastal Park",
      thumbnail: "/images/80s-coastal-park/hero.png",
    },
  },

  {
    slug: "80s-coastal-park",
    projectNumber: "02",
    title: "80s Coastal Park",
    shortTitle: "80s Coastal Park",
    englishTitle: "80s Coastal Park & Public Waterfront",
    category: "Waterfront & Recreation",
    academicLabel: "Landscape Design Project",
    year: 2026,
    location: "Tuşba, Van, Türkiye",
    area: "63 hectares / 630,000 m²",
    heroSubtitle: "A coastal park redesign combining nostalgia, ecological conservation and historical memory",
    shortDescription:
      "80s Coastal Park is a 63-hectare academic thematic landscape project on the Lake Van shoreline that integrates nostalgia, ecological conservation, historical interpretation and public recreation within a single coherent landscape masterplan organised across three primary landscape regions.",
    fullDescription:
      "80s Coastal Park is a 63-hectare academic landscape architecture project located on the Lake Van shoreline in Tuşba, Van. The project integrates nostalgia, ecological conservation, historical interpretation, public recreation and coastal landscape restoration within one coherent landscape masterplan. Organised into three primary landscape regions — the Northern Nostalgic Landscape, the Protected Reed Wetland and the Southern Dark Landscape — the design uses landscape as a medium for preserving collective memory: natural systems are protected rather than recreated, and historical events are interpreted through spatial experiences instead of conventional monuments. The concept development, planning, design, 3D modeling, visualization, video presentation and presentation board were completed by Emirhan Yalçın during university education.",
    conceptTitle: "Nostalgia as Design Method",
    conceptDescription:
      "80s Coastal Park redesigns the existing coastal area through the memory of the 1980s. Rather than dividing the park into independent programme zones, the entire site is orchestrated around three primary landscape characters — the Northern Nostalgic Landscape, the Protected Reed Wetland and the Southern Dark Landscape. Nostalgia, ecological conservation and historical memory are combined within a single landscape experience, creating a park that is both deeply specific to its location and accessible to the public.",
    role: ["Landscape Architect", "Concept Design", "Thematic Landscape Design", "Master Planning", "3D Modeling", "Visualization", "Video Presentation"],
    software: ["SketchUp", "Lumion", "AutoCAD", "Photoshop"],
    services: [
      "Landscape Architecture",
      "Urban Design",
      "Waterfront Planning",
      "Planting Design",
    ],
    heroImage: "/images/80s-coastal-park/hero.png",
    heroAlt: "80s Coastal Park — Night aerial render showing the full 630,000 m² coastal park with the Northern Nostalgic Landscape, Protected Reed Wetland and Southern Dark Landscape regions along the Lake Van shoreline",
    masterplanImage: "/images/80s-coastal-park/hero.png",
    masterplanTitle: "Master Plan",
    masterplanDescription:
      "The master plan is organized around three principal landscape regions: the Northern Nostalgic Landscape, the Protected Reed Wetland and the Southern Dark Landscape. The circulation system connects these three regions through pedestrian routes, bridges and public spaces while preserving the existing wetland reed ecosystem.",
    masterplanAlt: "80s Coastal Park — Full site master plan showing the Northern Nostalgic Landscape, Protected Reed Wetland and Southern Dark Landscape along the Lake Van shoreline",
    facts: [
      { label: "Area", value: "63 hectares / 630,000 m²" },
      { label: "Coastal Front", value: "3,080 m" },
      { label: "Year", value: "2026" },
      { label: "Location", value: "Tuşba, Van, Türkiye" },
      { label: "Project Type", value: "Academic Thematic Landscape Project" },
      { label: "Zones", value: "7" },
      { label: "Parking", value: "630 Vehicles" },
      { label: "Boardwalk / Bridge", value: "830 m" },
      { label: "Plant Species", value: "63" },
      { label: "Wetland Area", value: "2.8 hectares" },
    ],
    bridgeLength: "830 m Span",
    highlights: [
      "Nostalgic design strategy rooted in the collective memory of the 1980s",
      "Three landscape regions — Northern Nostalgic Landscape, Protected Reed Wetland, Southern Dark Landscape",
      "Continuous promenade following the existing shoreline with bicycle routes and uninterrupted Lake Van views",
      "Northern Nostalgic Landscape recreating the 1980s atmosphere through planting, open spaces, café terraces and the carnival area",
      "Protected Reed Wetland preserving the existing wetland ecosystem with observation platforms, bird habitat, rehabilitation of an existing drainage channel and carefully controlled visitor access",
      "Southern Dark Landscape interpreting significant historical events of the 1980s — including Chernobyl, Challenger, Berlin Wall, 1980 Turkish coup and El Chichón — through spatial design rather than conventional monuments",
      "830-metre Wetland Boardwalk with bird observation platforms connecting the northern and southern regions",
      "1,000-seat open-air amphitheatre designed for concerts, theatre, festivals and community events",
      "Distributed parking areas reducing vehicle concentration while providing access to multiple park entrances",
      "Drive-in and open-air cinema inspired by 1980s cinema culture within the Northern Nostalgic Landscape",
      "80s Museum presenting local and global events of the decade through interpretive displays",
      "80s Carnival Area inspired by the atmosphere of 1980s public festivals and community celebrations",
    ],
    gallery: [
      {
        src: "/images/80s-coastal-park/cafe.jpg",
        alt: "80s Coastal Park Café — waterfront social hub with terraces overlooking Lake Van",
        title: "Café",
        description:
          "The café is positioned within the Northern Nostalgic Landscape overlooking Lake Van. It serves the surrounding promenade, carnival area and recreational spaces, with terraces that create a social gathering point integrated into the landscape.",
        layout: "standard",
      },
      {
        src: "/images/80s-coastal-park/amusement-square.jpg",
        alt: "80s Coastal Park Chernobyl Memorial Landscape — themed outdoor space interpreting the environmental consequences of the disaster through planting and spatial composition",
        title: "Chernobyl Memorial Landscape",
        description:
          "This landscape interprets the environmental consequences of the Chernobyl disaster. Landscape elements, planting and open space are used instead of traditional monuments to convey historical memory through spatial experience.",
        layout: "standard",
      },
      {
        src: "/images/80s-coastal-park/challenger-memorial.jpg",
        alt: "80s Coastal Park Challenger Memorial — space shuttle model with reflection pool and gathering space overlooking Lake Van",
        title: "Challenger Memorial",
        description:
          "This memorial commemorates the NASA Challenger disaster and honors the crew who lost their lives in the 1986 mission. A shuttle replica rises above a quiet reflecting pool, framed by an adjoining gathering space that opens toward views across Lake Van, offering a place for quiet reflection within the broader historical interpretation of the 1980s.",
        layout: "portrait",
      },
      {
        src: "/images/80s-coastal-park/wetland-connection-bridge.jpg",
        alt: "80s Coastal Park Wetland Boardwalk — 830-metre boardwalk with bird observation platforms crossing the preserved reed wetland",
        title: "Wetland Boardwalk",
        description:
          "Approximately 830 metres in length, this boardwalk crosses the Protected Reed Wetland with bird observation platforms. It connects the Northern Nostalgic Landscape and the Southern Dark Landscape through the preserved wetland ecosystem.",
        layout: "wide",
      },
      {
        src: "/images/80s-coastal-park/parking-area.jpg",
        alt: "80s Coastal Park Distributed Parking Area — reinforced grass surface with tree canopy",
        title: "Distributed Parking Areas",
        description:
          "Parking is distributed across the project because of the site's overall scale. This approach reduces traffic concentration and provides access to multiple park entrances.",
        layout: "standard",
      },
      {
        src: "/images/80s-coastal-park/amphitheater.jpg",
        alt: "80s Coastal Park Open-Air Amphitheatre — 1,000-seat cultural venue integrated into the coastal landscape",
        title: "Open-Air Amphitheatre",
        description:
          "A 1,000-seat open-air amphitheatre designed for concerts, theatre, festivals and community events, serving the entire coastal park as a major cultural venue.",
        layout: "standard",
      },
    ],
    media: {
      type: "video",
      src: "/videos/80s-coastal-park.mp4",
      poster: "/images/80s-coastal-park/hero.png",
      title: "80s Coastal Park — Project Video",
      description:
        "A cinematic walkthrough of the 80s Coastal Park showcasing the design concept, the three landscape regions, view graphic animation motion, and project atmosphere.",
    },
    nextProject: {
      slug: "kizilay-camp",
      title: "Kızılay Camp Area",
      thumbnail: "/images/kizilay-camp/hero-render.jpg",
    },
  },
]

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getNextProject(
  currentSlug: string,
): Project | undefined {
  const current = projects.find((p) => p.slug === currentSlug)
  const next = current?.nextProject
  if (!next) return undefined
  return projects.find((p) => p.slug === next.slug)
}