/**
 * All site copy and list data, kept as editable data per the design handoff
 * ("structure content as easily editable data rather than hardcoded JSX").
 * A future "Current Openings" section can follow the same pattern.
 */

export const site = {
  email: "louis@magnihire.com",
  phone: "(305) 424-7356",
  phoneHref: "tel:+13054247356",
  linkedin: "https://www.linkedin.com/company/magnihire/",
  location: "Fort Myers, Florida",
};

/** Testimonials are illustrative placeholders — flip to false to hide the section. */
export const showTestimonials = true;

export const marqueeItems = [
  "Project Managers",
  "Superintendents",
  "Estimators",
  "Preconstruction Leaders",
  "Project Executives",
  "Directors of Construction",
  "Owner’s Representatives",
  "Construction Managers",
  "Project Engineers",
  "VPs of Construction",
];

export const clientTypes = [
  {
    name: "General Contractors",
    copy: "PMs, superintendents, and estimators qualified against your project types before you see a resume.",
  },
  {
    name: "Developer Builders",
    copy: "Leaders who can carry a project from land acquisition through vertical delivery.",
  },
  {
    name: "Real Estate Developers",
    copy: "Owner-side talent — project executives who protect your capital and hold GCs accountable.",
  },
  {
    name: "Owner’s Representative Firms",
    copy: "Owner’s reps with the technical depth and client presence to manage complex programs.",
  },
  {
    name: "Commercial Building Companies",
    copy: "Delivery teams for office, retail, healthcare, hospitality, and multifamily.",
  },
  {
    name: "Civil Construction Firms",
    copy: "Sitework, infrastructure, and heavy civil leadership — engineers to operations directors.",
  },
];

export const roleGroups = [
  {
    group: "Project Delivery",
    roles: [
      "Project Manager",
      "Senior Project Manager",
      "Assistant Project Manager",
      "Project Engineer",
    ],
  },
  {
    group: "Field Leadership",
    roles: ["Construction Manager", "Superintendent", "Senior Superintendent"],
  },
  {
    group: "Preconstruction",
    roles: ["Estimator", "Senior Estimator", "Preconstruction Manager"],
  },
  {
    group: "Executive",
    roles: [
      "Project Executive",
      "Director of Construction",
      "VP of Construction",
      "Owner’s Representative",
    ],
  },
];

export const employerServices = [
  {
    num: "01",
    name: "Permanent Placement",
    copy: "Full-cycle recruitment for direct hires — sourced, qualified, and closed.",
  },
  {
    num: "02",
    name: "Confidential Candidate Search",
    copy: "Discreet searches for sensitive replacements or strategic hires your competitors shouldn’t hear about.",
  },
  {
    num: "03",
    name: "Market Mapping",
    copy: "A clear picture of who holds the role you need across your market — before you commit to a search.",
  },
  {
    num: "04",
    name: "Candidate Shortlisting",
    copy: "Three to five genuinely qualified candidates, each pre-screened against your project types and culture. Not a resume flood.",
  },
  {
    num: "05",
    name: "Compensation Insight",
    copy: "Current, Florida-specific salary data so your offer lands the first time.",
  },
  {
    num: "06",
    name: "Interview Coordination",
    copy: "We manage scheduling, preparation, and feedback loops so momentum never stalls mid-process.",
  },
  {
    num: "07",
    name: "Talent Pipeline Development",
    copy: "Ongoing relationships with the leaders you’ll need for next year’s backlog — built before the need is urgent.",
  },
  {
    num: "08",
    name: "Offer & Onboarding Support",
    copy: "Offer structuring, counteroffer management, and follow-through past the start date so the hire sticks.",
  },
];

export const candidateChips = [
  "Project Management",
  "Field Leadership",
  "Preconstruction",
  "Executive Roles",
];

export const aboutPoints = [
  "U.S. construction focus",
  "Commercial & residential development knowledge",
  "Relationship-led recruitment",
  "Real-time market insight",
  "Long-term hiring partnerships",
  "Candidate confidentiality",
];

export const employerSteps = [
  {
    n: "1",
    title: "Understand the hiring need",
    copy: "Project pipeline, team structure, and what success in the seat actually looks like.",
  },
  {
    n: "2",
    title: "Map the market",
    copy: "Identify every credible candidate in range — including the ones not looking.",
  },
  {
    n: "3",
    title: "Qualify and shortlist",
    copy: "Deep screening against your project types, delivery methods, and culture.",
  },
  {
    n: "4",
    title: "Support interview, offer, and close",
    copy: "Coordination, compensation guidance, and counteroffer management through start date.",
  },
];

export const candidateSteps = [
  {
    n: "1",
    title: "Understand your career goals",
    copy: "Where you want to be in three years — not just your next title.",
  },
  {
    n: "2",
    title: "Identify suitable opportunities",
    copy: "Only roles that genuinely fit your experience and trajectory.",
  },
  {
    n: "3",
    title: "Introduce confidentially",
    copy: "Your resume never moves without your explicit permission.",
  },
  {
    n: "4",
    title: "Support through interview and offer",
    copy: "Preparation, honest feedback, and negotiation support to the finish.",
  },
];

export const testimonials = [
  {
    quote:
      "Magnihire filled a senior superintendent seat we’d been chasing for four months — in under three weeks. The shortlist was the strongest we’d seen from any firm.",
    who: "VP of Operations",
    where: "Commercial General Contractor, Tampa",
  },
  {
    quote:
      "They understood the difference between a good PM and one who can carry a $40M ground-up project without hand-holding. That distinction is rare in recruiting.",
    who: "Director of Construction",
    where: "Developer-Builder, Fort Myers",
  },
  {
    quote:
      "The process was confidential and precise. I never felt like a resume in a pile — and the role I landed was a genuine step up.",
    who: "Senior Project Manager",
    where: "Placed in Naples",
  },
];

export const marketGroups = [
  {
    region: "Southwest Florida",
    cities: [
      "Fort Myers",
      "Naples",
      "Cape Coral",
      "Estero",
      "Bonita Springs",
      "Punta Gorda",
      "Port Charlotte",
    ],
  },
  {
    region: "Tampa Bay",
    cities: ["Tampa", "St. Petersburg", "Clearwater"],
  },
  {
    region: "Gulf Coast & Central",
    cities: ["Sarasota", "Bradenton", "Lakeland"],
  },
];
