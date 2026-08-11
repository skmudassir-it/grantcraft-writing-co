export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: string;
  image: string;
  features: string[];
  description: string[];
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export const services: Service[] = [
  {
    slug: "grant-research-prospect-identification",
    title: "Grant Research & Prospect Identification",
    short: "Funder shortlists built on live giving data — so you apply only where you're a genuine fit.",
    icon: "fa-solid fa-magnifying-glass-dollar",
    image: "/images/service-1.jpg",
    features: [
      "Customized funder shortlists",
      "Eligibility & fit analysis",
      "Giving-history research",
      "Deadline & requirements tracking",
      "Priority-ranked prospect pipeline",
    ],
    description: [
      "Finding the right funders is half the battle. We map your mission, programs, and funding gaps against thousands of active grant-makers to surface the prospects most likely to say yes.",
      "Every shortlist is ranked by fit, capacity, and timing, with giving history, past grantees, and application intelligence attached — so your team spends its energy on opportunities that align, not long-shot applications.",
    ],
  },
  {
    slug: "grant-writing-proposal-development",
    title: "Grant Writing & Proposal Development",
    short: "Compelling narratives, logic models, and budgets that make funders say yes.",
    icon: "fa-solid fa-pen-nib",
    image: "/images/service-2.jpg",
    features: [
      "Full narrative development",
      "Logic models & theory of change",
      "Measurable goals & outcomes",
      "Persuasive budget narratives",
      "Submission-ready packages",
    ],
    description: [
      "Great proposals tell a story funders can fund. We build yours around a sharp theory of change, measurable outcomes, and language that matches the funder's priorities — not a template.",
      "From letters of inquiry to full federal applications, we handle the narrative, logic model, and budget justification, then package everything to the RFP's exact specifications.",
    ],
  },
  {
    slug: "grant-editing-review",
    title: "Grant Editing & Review",
    short: "A rigorous editorial pass that sharpens clarity, voice, and RFP alignment.",
    icon: "fa-solid fa-highlighter",
    image: "/images/service-3.jpg",
    features: [
      "Line-by-line editorial review",
      "Clarity & voice refinement",
      "RFP alignment audit",
      "Scorecard-style feedback",
      "Same-week turnaround",
    ],
    description: [
      "Already have a draft? We'll turn it into a proposal that reads like it was written to win. Our editors tighten structure, sharpen outcomes, and remove the jargon that buries good ideas.",
      "We also audit every section against the funder's scoring criteria, so reviewers find exactly what they're looking for — the way they're looking for it.",
    ],
  },
  {
    slug: "grant-management-reporting",
    title: "Grant Management & Reporting",
    short: "Compliance calendars, outcome tracking, and reports that keep funders coming back.",
    icon: "fa-solid fa-chart-line",
    image: "/images/service-4.jpg",
    features: [
      "Compliance & deadline calendars",
      "Interim & final report drafting",
      "Outcome tracking frameworks",
      "Funder communications",
      "Renewal-ready documentation",
    ],
    description: [
      "Winning the grant is step one; keeping the relationship healthy is the rest. We build reporting systems that track outcomes, meet every deadline, and demonstrate the stewardship funders reward with renewals.",
      "Our team drafts interim and final reports in your voice, backed by clean data — so every submission strengthens your case for the next award.",
    ],
  },
  {
    slug: "nonprofit-fundraising-strategy",
    title: "Nonprofit Fundraising Strategy",
    short: "A diversified revenue roadmap that makes grants work with the rest of your fundraising.",
    icon: "fa-solid fa-hand-holding-heart",
    image: "/images/service-5.jpg",
    features: [
      "Diversified revenue roadmaps",
      "Donor pipeline design",
      "Grants × fundraising integration",
      "Annual campaign planning",
      "Board & staff capacity building",
    ],
    description: [
      "Grants work best inside a broader strategy. We help you design a fundraising mix — institutional, individual, corporate — where each channel reinforces the others and no single funder owns your future.",
      "We also coach your board and staff on the routines that sustain a healthy pipeline: prospect meetings, cultivation touchpoints, and timely follow-through.",
    ],
  },
  {
    slug: "foundation-corporate-relations",
    title: "Foundation & Corporate Relations",
    short: "Cultivation plans and stewardship that turn one-time funders into long-term partners.",
    icon: "fa-solid fa-handshake",
    image: "/images/service-6.jpg",
    features: [
      "Funder relationship cultivation",
      "Stewardship & cultivation plans",
      "Corporate partnership decks",
      "Site-visit preparation",
      "Funder engagement calendars",
    ],
    description: [
      "Funders fund relationships, not just proposals. We design cultivation strategies that move prospects from cold call to trusted partner — with the right touchpoints at the right moments.",
      "From corporate partnership decks to site-visit preparation, we make sure your strongest advocates inside each funder can champion your work with confidence.",
    ],
  },
  {
    slug: "grant-compliance-budgets",
    title: "Grant Compliance & Budgets",
    short: "Budgets and compliance frameworks that survive the strictest audit.",
    icon: "fa-solid fa-file-invoice-dollar",
    image: "/images/service-7.jpg",
    features: [
      "Budget development & justification",
      "Compliance requirement audits",
      "Cost-allocation guidance",
      "Allowability checks",
      "Audit-ready documentation",
    ],
    description: [
      "A proposal is only as strong as its budget. We build realistic, well-justified budgets that align with funder guidelines — and we audit your existing awards for compliance gaps before they become findings.",
      "Our compliance reviews cover allowability, cost allocation, and documentation, giving your finance team and auditors a single source of truth.",
    ],
  },
];

export const stats = [
  { value: "$48M+", label: "In grants secured" },
  { value: "94%", label: "Proposal win rate" },
  { value: "220+", label: "Grants awarded" },
  { value: "12 yrs", label: "Writing experience" },
];

export const features = [
  {
    icon: "fa-solid fa-seedling",
    title: "Mission-First Writing",
    text: "Every proposal leads with your impact story, backed by outcomes funders can measure.",
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "Data-Driven Targeting",
    text: "We match your programs against live funder intelligence — no cold, low-fit applications.",
  },
  {
    icon: "fa-solid fa-clock",
    title: "On-Time, Every Time",
    text: "Deadlines are sacred. Our studio pipeline delivers drafts early, with review time built in.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Compliance Certainty",
    text: "RFP requirements, budgets, and attachments are triple-checked against every guideline.",
  },
  {
    icon: "fa-solid fa-award",
    title: "94% Win Rate",
    text: "Our proposals consistently outperform sector averages — and we re-bid smarter when we don't win.",
  },
  {
    icon: "fa-solid fa-users",
    title: "Senior Writers Only",
    text: "No juniors learning on your dime. Every project is staffed by writers with 10+ years in philanthropy.",
  },
];

export const testimonials = [
  {
    quote:
      "GrantCraft turned a rough idea into a $150,000 award in eight weeks. They understood our mission better than we could explain it.",
    name: "Maria Gonzalez",
    role: "Executive Director",
    org: "Riverside Community Alliance",
  },
  {
    quote:
      "We'd struck out six times in a row. GrantCraft rebuilt our narrative, and we won three grants in our first year together.",
    name: "Daniel Okafor",
    role: "Founder",
    org: "Bright Futures Initiative",
  },
  {
    quote:
      "Their research saved us hundreds of hours. Every prospect on their shortlist was a genuine fit — and two said yes.",
    name: "Sarah Kim",
    role: "Development Director",
    org: "Harbor Arts Alliance",
  },
  {
    quote:
      "The budgets alone were worth the fee. Our CFO finally stopped dreading the compliance review.",
    name: "James Whitfield",
    role: "COO",
    org: "Community Health Partners",
  },
  {
    quote:
      "Professional, fast, and deeply organized. GrantCraft feels like an in-house development team, not a vendor.",
    name: "Priya Raman",
    role: "Board Chair",
    org: "NextGen Scholars",
  },
  {
    quote:
      "They wrote our first federal application and got us to the interview stage. Nobody else believed we could compete at that level.",
    name: "Tom Alvarez",
    role: "Executive Director",
    org: "Southside Youth Corps",
  },
];

export const faqs = [
  {
    q: "How much does a grant proposal cost?",
    a: "Project-based proposals start at $2,900 and scale with complexity and budget size. Retainers for ongoing research and writing start at $1,900/month. Every engagement includes a fixed, transparent quote before work begins.",
  },
  {
    q: "What is your success rate?",
    a: "Our clients win 94% of the proposals we write together — roughly four times the sector average. We track every outcome and report results honestly.",
  },
  {
    q: "How long does it take to write a proposal?",
    a: "A single foundation proposal typically takes 3–4 weeks from kickoff to submission. Federal and complex applications run 6–10 weeks. Rush timelines are available for urgent deadlines.",
  },
  {
    q: "Which funders do you research?",
    a: "We scan foundations, corporations, and government programs that fund in your geography and issue area. Shortlists include eligibility, giving history, past grantees, and timing intelligence.",
  },
  {
    q: "Do you work with small nonprofits?",
    a: "Absolutely — more than half our clients have budgets under $1M. We right-size scope and pricing so small teams can compete with institutional players.",
  },
  {
    q: "What do you need from us to get started?",
    a: "A one-hour kickoff call, your program materials, and any past proposals or feedback. We handle the rest — research, narrative, budgets, and submission packaging.",
  },
  {
    q: "Do you help with reporting after an award?",
    a: "Yes. Grant management and reporting is one of our core services, so funders see disciplined stewardship and renewal-ready outcomes from day one.",
  },
];

export const projects = [
  {
    title: "Riverside Community Garden",
    org: "Riverside Community Alliance",
    amount: "$250,000",
    result: "Capital grant funded in 11 weeks",
    summary:
      "We built a land-use narrative, engaged the city's food-systems funder, and delivered a logic model that turned a beloved garden into a permanent community asset.",
    image: "/images/project-1.jpg",
    tags: ["Capital Campaign", "Food Systems", "Municipal Funder"],
  },
  {
    title: "Bright Futures Literacy Initiative",
    org: "Bright Futures Initiative",
    amount: "$180,000",
    result: "Two-year program grant",
    summary:
      "After six straight rejections, we rebuilt the program's theory of change around measurable reading gains. The funder approved full funding in one review cycle.",
    image: "/images/project-2.jpg",
    tags: ["Education", "Program Grant", "Family Foundation"],
  },
  {
    title: "Harbor Arts Multi-Year Operating Support",
    org: "Harbor Arts Alliance",
    amount: "$350,000",
    result: "Three-year operating award",
    summary:
      "A foundation-relations campaign paired with a stewardship plan landed the Alliance its first multi-year general operating support — the largest gift in its history.",
    image: "/images/project-3.jpg",
    tags: ["Arts & Culture", "Operating Support", "Corporate Funder"],
  },
];
