// Single source of truth for all portfolio content.

export const hero = {
  name: "Ethan Buskell",
  tagline:
    "Mechanical Engineering student at the University of Bath who designs, builds and machines real systems, from CNC-cut race car moulds to AI-controlled robots, with a growing interest in financial markets.",
  subTagline: "A-Levels: Further Maths (A) · Maths (A*) · Physics (A) · Computer Science (A)",
  oneLiner:
    "Mechanical engineer in training, building real-world systems with CAD, CNC machining, and hardware integration, alongside a developing interest in markets.",
};

export const about = {
  body: "Ethan is a Mechanical Engineering student at the University of Bath. He left Norwich School with A-Levels in Further Mathematics, Mathematics, Physics and Computer Science, after GCSEs of seven Grade 9s, two Grade 8s, one Grade 7 and one Grade 6. He designs, builds and machines real systems: Fusion 360 CAD, CNC routing and milling, and hardware integration, and codes alongside with agentic AI tools.",
  // Quick facts, rendered under the "Snapshot" heading in the About section.
  highlights: [
    "Outstanding Achievement Award for GCSE results",
    "Dual UK / US citizen",
    "Based in Norfolk, UK",
  ],
};

export type EducationEntry = {
  institution: string;
  course: string;
  dates: string;
  points?: string[];
};

export const education: EducationEntry[] = [
  {
    institution: "University of Bath",
    course: "BEng Mechanical Engineering",
    dates: "Sept 2026 to June 2029",
  },
  {
    institution: "Norwich School, Norwich",
    course: "A-Levels and GCSEs",
    dates: "Sept 2019 to June 2026",
    points: [
      "A-Levels: Further Mathematics (A), Mathematics (A*), Physics (A), Computer Science (A)",
      "GCSEs: 11 subjects, seven Grade 9s, two Grade 8s, one Grade 7, one Grade 6",
      "Awards: Outstanding Achievement Award for GCSE results",
    ],
  },
];

export type EngineeringRole = {
  role: string;
  org: string;
  location?: string;
  dates: string;
  points: string[];
  // Set when a project card-style media slot should render for this role.
  mediaPlaceholder?: string;
  // Path to a static photo (e.g. "/images/tbr-mould.jpg"), shown instead of
  // the mediaPlaceholder slot once supplied.
  photo?: string;
};

export const engineeringExperience: EngineeringRole[] = [
  {
    role: "Head of CNC Manufacturing",
    org: "Team Bath Racing Electric",
    location: "University of Bath",
    dates: "2026 to Present",
    points: [
      "Sole operator of the team's CNC router, machining the moulds for the car's aerodynamic parts independently",
      "Fixed a 6% X/Y overtravel by recalibrating the controller (12 to 12.7 mm/rev); built the Fusion machine definition",
      "Writing the team's CNC user guide so other members can run the machine safely",
    ],
  },
  {
    role: "Precision Engineering Shadowing Placement",
    org: "Redco",
    location: "Norfolk",
    dates: "July 2026",
    points: [
      "Followed parts from drawing through setup, machining and inspection, learning how tolerances drive tooling and fixturing",
    ],
  },
  {
    role: "CNC Machining Shadowing Placement",
    org: "Milltech",
    location: "Norfolk",
    dates: "June 2026",
    points: [
      "Saw how automated 5-axis milling ran near lights-out for around 17 hours a day, concentrating the business's margin",
      "Learnt the procedures needed for micron-level precision, and ran a production batch independently",
    ],
  },
];

export type FinanceRole = {
  role: string;
  org: string;
  dates: string;
  points: string[];
};

export const financeExperience: FinanceRole[] = [
  {
    role: "Finance Accelerator Simulation",
    org: "AmplifyMe x Morgan Stanley",
    dates: "2026",
    points: [
      "Placed 4th of 130 overall, with the second-highest commission of all participants in the Investment Banking round",
      "Improved from 57th/114 (Asset Management) and 41st/116 (IB) in the first simulation by keeping to a pre-set strategy",
      "Progressed past the simulation stage of the Morgan Stanley Global Markets Academy, a live trading round (Dec 2026)",
    ],
  },
  {
    role: "Team Portfolio Manager",
    org: "UMushroom UK Investment Competition",
    dates: "Oct to Dec 2026",
    points: [
      "Co-built a ten-rule stock screen on valuation, quality, momentum and risk, using PEG ratio, FCF yield and more",
      "Finished 10th at the University of Bath and reached the pitch round, presenting and defending our strategy to two industry judges",
      "Rotated through analyst, risk and portfolio roles; learnt concentration risk when our tech stocks fell together",
    ],
  },
];

export type Job = {
  role: string;
  org: string;
  location: string;
  dates?: string;
  points: string[];
};

export const experience: Job[] = [
  {
    role: "Founder",
    org: "County Cutters",
    location: "Norfolk",
    dates: "2024 to 2025",
    points: [
      "Set up and ran a landscaping business alongside full-time study, handling pricing, scheduling and customers",
      "Built and deployed its website with HTML and CSS on GitHub Pages",
    ],
  },
  {
    role: "Retail Assistant",
    org: "E J Cook & Co",
    location: "Norwich",
    dates: "2024",
    points: [
      "Delivered front-line customer service",
      "Kept the store clean and well organised",
      "Handled perishable goods to standard",
    ],
  },
  {
    role: "Kitchen Porter",
    org: "The Boathouse",
    location: "Ormesby",
    dates: "2025 and 2026",
    points: [
      "Worked in a team of 8–9",
      "Performed efficiently under sustained, high pressure",
    ],
  },
  {
    role: "Paper Delivery",
    org: "Town & Country News",
    location: "Hickling",
    points: [
      "Delivered to 160+ houses for a local newspaper",
      "Sustained the round reliably for two years",
    ],
  },
];

export type ProjectCategory = "Software" | "Hardware & CAD";

export type Project = {
  name: string;
  description: string;
  stack: string[];
  category: ProjectCategory;
  // Flagship project — gets the wider card + "Flagship" badge.
  featured?: boolean;
  // Optional sub-feature chips, used to break up dense flagship descriptions.
  modules?: string[];
  // Optional bullet points, for projects with more than one distinct update.
  points?: string[];
  href?: string;
  // Set when the project doesn't have a CAD model/photo attached yet, so the
  // card renders a visible placeholder slot instead of nothing.
  mediaPlaceholder?: string;
  // Path to a static photo (e.g. "/images/ultrasonic-radar.jpg"), shown
  // instead of the mediaPlaceholder slot once supplied.
  photo?: string;
};

// Display order of the grouped project sections.
export const projectCategories: ProjectCategory[] = ["Software", "Hardware & CAD"];

export const projects: Project[] = [
  {
    name: "Webtrips",
    description:
      "Ski-holiday travel agency with a Node.js and MySQL backend producing AI-driven price estimates from structured travel data, built with agentic AI coding tools. Hosted on Render.",
    stack: ["Node.js", "MySQL", "AI"],
    category: "Software",
    href: "https://webtrips.co.uk/",
  },
  {
    name: "County Cutters",
    description:
      "Landscaping business website, hand-built and deployed on GitHub Pages, used to advertise and run a small landscaping business.",
    stack: ["HTML", "CSS", "GitHub Pages"],
    category: "Software",
    href: "https://countycutters.github.io/index.html",
  },
  {
    name: "Automated Outdoor Feed Dispenser",
    description:
      "Weatherproof PETG dispenser, proven over 12 months outdoors, with internet control for livestream viewers.",
    stack: ["Fusion 360", "PETG", "Python"],
    category: "Hardware & CAD",
    photo: "/images/outdoor-feed-dispenser.jpg",
  },
  {
    name: "LeLamp",
    description:
      "Five-axis robotic lamp integrating servo actuation, sensor input and an AI control layer.",
    points: [
      "Redesigned the first build to incorporate OpenClaw, an extra button, a screen and an improved microcontroller",
    ],
    stack: ["Fusion 360", "Python"],
    category: "Hardware & CAD",
    featured: true,
    photo: "/images/lelamp.jpg",
  },
  {
    name: "iQuad",
    description:
      "Redesigned a legacy amplifier control panel around modern hardware, and CAM-cut the cover on my own CNC to 0.1 mm.",
    stack: ["Hardware", "CNC", "3D printing"],
    category: "Hardware & CAD",
    photo: "/images/iquad.jpg",
  },
  {
    name: "CNC Router",
    description:
      "Converted a CNC engraving machine into a milling machine, setting tooling and cutting parameters for aluminium and oak. Configured Fusion 360 for post processing by modelling the machine, clamps and spoilboard for crash prevention.",
    stack: ["Fusion 360", "CNC", "CAM"],
    category: "Hardware & CAD",
    // Interactive 3D model also lives in the CAD section below (cadModels).
    photo: "/images/cnc-router.png",
  },
  {
    name: "Ultrasonic Radar",
    description:
      "Mechatronics project at the University of Bath: printed an Arduino enclosure over two CAD iterations, streamed sensor data to MATLAB, and built a radar-style GUI.",
    stack: ["Arduino", "MATLAB", "Fusion 360"],
    category: "Hardware & CAD",
    photo: "/images/ultrasonic-radar.png",
  },
];

export type CadModel = {
  name: string;
  description: string;
  src: string;
  // Per-model dimension callouts shown on hover (technical-drawing convention).
  dims: { top: string; bottom: string };
};

export const cadModels: CadModel[] = [
  {
    name: "Outdoor Feed Dispenser",
    description:
      "Weatherproof PETG enclosure, 12 months outdoor-tested, with internet control for livestream viewers.",
    src: "/models/treat-dispenser.glb",
    dims: { top: "Ø 48mm", bottom: "±0.1mm Rev A" },
  },
  {
    name: "LeLamp",
    description:
      "Five-axis robotic lamp reacting to real-world inputs; Fusion 360 joints redesigned for +70% tensile strength.",
    src: "/models/robot-lamp.glb",
    dims: { top: "Ø 32mm", bottom: "±0.2mm Rev B" },
  },
  {
    name: "iQuad Speaker Panel",
    description:
      "Reverse-engineered amplifier control panel, rebuilt with modern hardware in the original casing.",
    src: "/models/speaker-panel.glb",
    dims: { top: "120 × 60mm", bottom: "±0.1mm Rev A" },
  },
  {
    name: "CNC Router",
    description:
      "Converted CNC engraving machine, reconfigured as a milling machine with a modelled clamp/spoilboard setup.",
    src: "/models/cnc-router.glb",
    dims: { top: "600 × 400mm", bottom: "±0.1mm Rev A" },
  },
];

export const cadNote = "Drag to rotate · Scroll to zoom · Designed in Fusion 360";

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "CAD and CAM",
    items: [
      "Fusion 360 (assemblies, drawings, CAM and post processing)",
      "Inventor CAM",
    ],
  },
  {
    label: "Manufacturing",
    items: [
      "CNC routing and milling",
      "WinPC-NC machine setup and calibration",
      "Bambu Lab 3D printing",
      "Soldering",
    ],
  },
  {
    label: "Programming and electronics",
    items: [
      "Python",
      "MATLAB",
      "Arduino",
      "Node.js",
      "MySQL",
      "HTML/CSS",
      "Git/GitHub",
      "Agentic AI coding tools",
    ],
  },
  {
    label: "Finance",
    items: ["Equity screening and valuation metrics", "Trading simulations"],
  },
  {
    label: "Other",
    items: ["Adobe Suite", "Microsoft Office"],
  },
];

// Leadership & Activities: kept as a flat list, same visual style as the
// About section's snapshot highlights.
export const leadership: string[] = [
  "Bath Finance and Economics Society: member (2026 to present); attended a City Asset Management Insight Day and workshop",
  "University of Bath Drones Team: member (2026 to present) of a team of six building a small drone",
  "University of Bath Football: team member (2026 to present)",
  "Duke of Edinburgh's Award: Gold, Silver and Bronze (2022 to 2026)",
];

// Interests: kept as a flat list, same visual style as Leadership.
export const interests: string[] = [
  "Capital spending in the AI race",
  "Equity markets",
  "US and UK manufacturing",
  "Product design",
  "Competitive running",
  "Football",
];

export const contact = {
  email: "ethan.buskell@gmail.com",
  github: "https://github.com/etbus07",
  githubLabel: "github.com/etbus07",
  linkedin: "https://www.linkedin.com/in/ethan-buskell-bb47a52a9",
  location: "Norfolk, UK",
  citizenship: "Dual UK / US citizen",
  cvEngineering: "/cv-engineering.pdf",
  cvFinance: "/cv-finance.pdf",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "CAD", href: "#cad" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Finance", href: "#finance" },
  { label: "Contact", href: "#contact" },
];
