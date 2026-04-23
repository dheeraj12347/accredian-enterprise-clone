import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  BarChart3,
  Blocks,
  BriefcaseBusiness,
  Building2,
  Clock3,
  Globe2,
  GraduationCap,
  Handshake,
  Layers3,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type Stat = {
  label: string;
  value: string;
  detail: string;
};

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type JourneyStep = {
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const navItems: NavItem[] = [
  { label: "Solutions", href: "#solutions" },
  { label: "How It Works", href: "#workflow" },
  { label: "Results", href: "#results" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const partnerLogos = [
  "Tata Digital",
  "Razorpay",
  "UpGrad",
  "BYJU'S",
  "CRED",
  "Freshworks",
];

export const platformHighlights: Stat[] = [
  {
    label: "Learner activation",
    value: "84%",
    detail: "Average first-month engagement across enterprise cohorts.",
  },
  {
    label: "Program launch speed",
    value: "14 days",
    detail: "From kickoff to branded learning rollout with guided onboarding.",
  },
  {
    label: "Manager visibility",
    value: "3x",
    detail: "Increase in progress tracking through structured dashboards.",
  },
];

export const impactStats: Stat[] = [
  {
    label: "Enterprise learners supported",
    value: "50k+",
    detail: "Scaled learning experiences across teams, cohorts, and locations.",
  },
  {
    label: "Skill pathways configured",
    value: "120+",
    detail: "Role-based tracks spanning sales, operations, and leadership.",
  },
  {
    label: "Completion improvement",
    value: "37%",
    detail: "Observed lift after introducing mentorship and nudges.",
  },
  {
    label: "Admin hours saved",
    value: "18 hrs",
    detail: "Weekly operational time reduced through reusable workflows.",
  },
];

export const featureCards: Feature[] = [
  {
    title: "Branded cohort journeys",
    description:
      "Launch role-specific programs with custom milestones, nudges, and completion logic.",
    icon: Layers3,
  },
  {
    title: "Mentor-led engagement",
    description:
      "Blend structured content with live interventions, office hours, and outcome reviews.",
    icon: Handshake,
  },
  {
    title: "Leadership dashboards",
    description:
      "Track activation, course completion, assessment health, and at-risk learners in one place.",
    icon: BarChart3,
  },
  {
    title: "Enterprise-grade governance",
    description:
      "Control access, cohorts, and visibility with dependable admin workflows and reporting.",
    icon: ShieldCheck,
  },
  {
    title: "Multi-team deployment",
    description:
      "Support onboarding, capability building, and leadership academies from the same platform.",
    icon: Building2,
  },
  {
    title: "Outcome-oriented design",
    description:
      "Tie every track to measurable role readiness, promotions, or business KPIs.",
    icon: Sparkles,
  },
];

export const enterpriseBenefits: Feature[] = [
  {
    title: "Faster team ramp-up",
    description:
      "Reduce time-to-productivity for new hires with structured milestone paths.",
    icon: Clock3,
  },
  {
    title: "Role-based learning at scale",
    description:
      "Deliver tailored programs for sales, operations, support, and leadership teams.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Cross-location consistency",
    description:
      "Standardize the learning experience for distributed teams without losing flexibility.",
    icon: Globe2,
  },
  {
    title: "Better learner retention",
    description:
      "Keep participation high with guided cohorts, reminders, and mentor touchpoints.",
    icon: UsersRound,
  },
];

export const journeySteps: JourneyStep[] = [
  {
    title: "Discover the skill gap",
    description:
      "We map roles, learner personas, and the business outcomes your academy needs to deliver.",
  },
  {
    title: "Design the program stack",
    description:
      "Learning paths, checkpoints, communication journeys, and dashboards are configured around that brief.",
  },
  {
    title: "Launch with enterprise support",
    description:
      "Teams get a polished rollout, onboarding assets, and stakeholder visibility from day one.",
  },
  {
    title: "Measure and optimize",
    description:
      "Performance signals, completion patterns, and mentor feedback help continuously improve outcomes.",
  },
];

export const useCases: Feature[] = [
  {
    title: "Employee onboarding academies",
    description:
      "Help new hires become role-ready faster with structured, mentor-supported pathways.",
    icon: GraduationCap,
  },
  {
    title: "Leadership development",
    description:
      "Run high-touch programs for managers and future leaders with assessments and reflection loops.",
    icon: BadgeCheck,
  },
  {
    title: "Capability transformation",
    description:
      "Upskill teams for product shifts, digital adoption, and changing customer expectations.",
    icon: Blocks,
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "The program gave us a much cleaner way to onboard new relationship managers across locations. Teams adopted it quickly because the experience felt guided, not overwhelming.",
    name: "Ritika Sharma",
    role: "Head of L&D, Fintech Enterprise",
  },
  {
    quote:
      "We needed executive visibility, learner motivation, and less manual coordination. This model brought all three together in one operating rhythm.",
    name: "Arjun Menon",
    role: "Program Director, SaaS Organization",
  },
  {
    quote:
      "Our internal academy finally felt premium. The dashboards made stakeholder reviews easier, and learners stayed engaged deeper into the program.",
    name: "Neha Batra",
    role: "Talent Transformation Lead, Consumer Brand",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Is this built for enterprise onboarding only?",
    answer:
      "No. The same structure works for onboarding, functional upskilling, leadership development, and certification-driven internal academies.",
  },
  {
    question: "Can the lead form be connected to a real backend later?",
    answer:
      "Yes. The current implementation uses App Router route handlers as a mock backend, so it can be replaced with a database or CRM integration without changing the UI flow.",
  },
  {
    question: "Is the page optimized for mobile?",
    answer:
      "Yes. The layout, spacing, navigation, cards, and form are designed to adapt cleanly from small screens to wide desktop layouts.",
  },
];
