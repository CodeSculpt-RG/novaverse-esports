const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi NovaVerse Esports, I would like to connect with your team about tournaments, team registration, or partnerships."
);

export const SOCIAL_LINKS = {
  DISCORD: "https://discord.com/invite/d7ebM3ESvm",
  INSTAGRAM: "https://www.instagram.com/novaverseesports.in",
  YOUTUBE: "https://www.youtube.com/@NovaVerseEsportsIN",
  LINKEDIN: "https://www.linkedin.com/company/novaverseesports",
  WHATSAPP: `https://wa.me/919569196327?text=${WHATSAPP_MESSAGE}`,
};

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Events", href: "/events" },
  { name: "Partners", href: "/partners" },
  { name: "About", href: "/about" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact", href: "/contact" },
];

export const EVENTS = [
  {
    title: "NovaVerse Legends Arena",
    game: "BGMI",
    status: "Completed",
    prizePool: "Rs. 10,000",
    slots: "250",
    date: "February 2025",
    type: "Online"
  },
  {
    title: "Cricket Elite Ultimate Cup",
    game: "WCC3",
    status: "Completed",
    prizePool: "Rs. 5,000",
    slots: "20",
    date: "May 2025",
    type: "Online"
  },
  {
    title: "NovaVerse Weekly Wars",
    game: "BGMI",
    status: "Completed",
    prizePool: "Rs. 5,000",
    slots: "120",
    date: "October 2025",
    type: "Online"
  },
  {
    title: "BGMI WOW Championship",
    game: "BGMI",
    status: "Completed",
    prizePool: "Rs. 2,000",
    slots: "60",
    date: "November 2025",
    type: "Online"
  },
  {
    title: "Stumble Solo Legends",
    game: "Stumble Guys",
    status: "Completed",
    prizePool: "Rs. 1,200",
    slots: "20",
    date: "April 2026",
    type: "Online"
  },
  {
    title: "NovaVerse Conquest Season-1",
    game: "BGMI",
    status: "Cancelled",
    prizePool: "Rs. 20,000",
    slots: "450",
    date: "April 2026",
    type: "Online",
    note: "Event cancelled due to low active registered teams."
  },
  {
    title: "The Rise Of Dragons",
    game: "BGMI & Free Fire",
    status: "Cancelled",
    prizePool: "Rs. 50,000",
    slots: "2500",
    date: "March 2026",
    type: "Online",
    note: "Production Partner: NovaVerse Esports. Event organised by KXN Esports."
  }
];

export const STATS = [
  { value: "3+", label: "Tournaments Hosted" },
  { value: "5,000+", label: "Players Competed" },
  { value: "Rs. 3L+", label: "Prize Pool" },
  { value: "Growing", label: "Community" },
];

export const HOME_FEATURES = [
  {
    title: "Competitive Events",
    description: "Elite tournaments and grassroots leagues built around fair play, energy, and clean production.",
  },
  {
    title: "Champion Teams",
    description: "Talent-first programs that help players compete, improve, and build a credible esports path.",
  },
  {
    title: "Community Media",
    description: "Creator-led stories, match coverage, and community experiences that keep fans close to the action.",
  },
];

export const SERVICES = [
  {
    title: "Curate IP's",
    shortDescription: "Build original esports properties, tournament formats, and content franchises designed for long-term community growth.",
    description: "We specialize in creating and nurturing unique esports intellectual properties that resonate with gaming audiences. Our team collaborates closely with brands to build compelling narratives, memorable tournaments, and scalable content ecosystems that generate long-term value and audience loyalty.",
    included: ["Tournament Series Creation", "Brand Identity Development", "Content Franchise Building", "Audience Growth Strategies"],
    ctaText: "Start Building"
  },
  {
    title: "Brand Activation",
    shortDescription: "Launch authentic gaming campaigns that connect brands with esports audiences through events, creators, and communities.",
    description: "Transform your brand presence within gaming culture through immersive campaigns, authentic community engagement, and unforgettable esports experiences.",
    included: ["In-Game Integrations", "Live Event Activations", "Influencer Collaborations", "Community Campaigns"],
    ctaText: "Activate Your Brand"
  },
  {
    title: "White Label Production",
    shortDescription: "Deliver professional esports tournaments, broadcasts, and operations under your own brand identity.",
    description: "Deliver professional esports experiences without investing in internal infrastructure. NovaVerse provides complete white-label production under your brand identity.",
    included: ["Full Broadcast Production", "Tournament Management", "Technical Infrastructure", "Event Execution"],
    ctaText: "Launch Production"
  },
  {
    title: "Media Content Production",
    description: "Our creative studio develops premium esports content that captures competitive intensity and drives audience growth across platforms.",
    included: ["Video Production", "Stream Graphics", "Social Content", "Documentary Storytelling"],
    ctaText: "Create Content"
  },
  {
    title: "Media Rights",
    description: "Navigate esports broadcasting and licensing opportunities with expert strategic guidance designed to maximize reach and commercial value.",
    included: ["Broadcasting Partnerships", "Licensing Negotiations", "Distribution Strategy", "Revenue Optimization"],
    ctaText: "Explore Media Rights"
  }
];

export const CORE_VALUES = [
  { title: "Player First", desc: "Every decision we make prioritizes the well-being, competitive integrity, and growth of our players." },
  { title: "Integrity In Competition", desc: "We uphold the highest standards of fairness, enforcing strict rules to ensure pure competition." },
  { title: "Community At The Core", desc: "Our strength comes from our fans, creators, and amateur players who shape the culture of our ecosystem." },
  { title: "Innovation Always", desc: "We constantly push the boundaries of production, storytelling, and digital fan engagement." },
  { title: "Esports Future", desc: "Committed to creating sustainable career paths in gaming for the next generation of champions." },
  { title: "Professional Production", desc: "Delivering broadcast-quality experiences that rival traditional sports in entertainment value." }
];

export const TEAM_MEMBERS = [
  { name: "Sarvesh Raikvar", role: "Founder & Chief Executive Officer", desc: "Leading the strategic vision and long-term ecosystem growth of NovaVerse Esports.", tags: ["Strategy", "Leadership", "Esports Business"] },
  { name: "Varun Yadav", role: "Chief Operating Officer", desc: "Driving operational excellence, daily management, and organizational scaling.", tags: ["Operations", "Management", "Execution"] },
  { name: "Rohit Pal", role: "Partnership & Sponsorship Lead", desc: "Connecting global brands with the esports audience through premium integrations.", tags: ["Sponsorships", "B2B", "Brand Growth"] },
  { name: "G Rahul", role: "Technical Lead", desc: "Architecting the digital platforms and technological infrastructure powering NovaVerse.", tags: ["Engineering", "Platform", "Innovation"] },
  { name: "Aadi (Shadow)", role: "League Operations Lead", desc: "Ensuring flawless execution, competitive integrity, and smooth tournament experiences.", tags: ["Tournaments", "Operations", "Rulebooks"] }
];
