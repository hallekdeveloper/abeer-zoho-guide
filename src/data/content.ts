export const brand = {
  partner: "Hallek Technologies",
  client: "Al Abeer Medical Group",
  product: "Zoho CRM Plus Implementation",
  subtitle:
    "Built entirely on Zoho CRM Plus — complete solution, architecture, flows, and micro-steps you configure inside the suite.",
};

export const stats = [
  { label: "Branches", value: "28" },
  { label: "BRD apps", value: "7" },
  { label: "Integrations", value: "7+" },
  { label: "Users (phase 1)", value: "30–50" },
];

export const goals = [
  "Run Al Abeer patient engagement on Zoho CRM Plus (one suite, one login)",
  "Convert digital leads into booked visits and retained patients",
  "Replace Excel Meta downloads with one CRM Plus pipeline",
  "Automate WhatsApp / SMS / email / push for reminders & reactivation",
  "Integrate HIS C-Med + Grandstream — never replace clinical HIS",
  "Replace Asana with Zoho Projects; give CEO live Analytics dashboards",
];

export const hardRules = [
  {
    title: "HIS C-Med = source of truth",
    detail: "Patient clinical data and confirmed appointments live only in HIS.",
  },
  {
    title: "Non-clinical in Zoho only",
    detail: "Name, mobile, email, National ID, MRN (read-only), prefs, appointment status history.",
  },
  {
    title: "Forbidden in CRM",
    detail: "Diagnosis, prescriptions, lab results, treatment notes, medical history.",
  },
  {
    title: "Middleware only for web/app",
    detail: "Website and mobile app never hold Zoho CRM OAuth tokens — all traffic via middleware.",
  },
  {
    title: "Assignment rule",
    detail: "Branch + Service + Language → round-robin in branch call-center team. SLA: 5 minutes.",
  },
  {
    title: "Inactive patient",
    detail: "No visit/appointment in 6 months → automated reactivation journey.",
  },
  {
    title: "Lead → Contact",
    detail:
      "Proposed rule: convert when HIS confirms OR MRN is created. After convert, visit and no-show live on Appointment + Contact. Client sign-off is REQ-05 because Q2.7 still says convert after Qualified.",
  },
  {
    title: "PDPL / health segments",
    detail: "Diabetic, post-surgery, chronic segments need DPO/legal approval before CRM marketing use.",
  },
];

/** BRD payment installments — commercial gates before full build */
export const payments = [
  {
    name: "First Payment — Project Initiation & Mobilization",
    pct: "30%",
    due: "Upon contract signing — kick-off, planning, setup",
  },
  {
    name: "Second Payment — Discovery & Planning Completion",
    pct: "20%",
    due: "Upon BRD + SoW + timeline approval — before full-scale build",
  },
  {
    name: "Final Payment — Project Completion & Handover",
    pct: "50%",
    due: "After UAT + delivery; due within 14 days of UAT Readiness Notice",
  },
];

export const paymentNote =
  "Payments 1+2 (50%) must be fully paid before full-scale implementation starts. Delay >14 days may suspend access.";

export const apps = [
  {
    name: "Zoho CRM",
    role: "CRM Plus · Lead → patient hub",
    owner: "Call Center + Marketing",
    bullets: [
      "Lead pipeline & stages inside CRM Plus",
      "Branch / service / language assignment",
      "Duplicate check (Mobile + National ID + MRN)",
      "Appointment request tracking → HIS",
      "5-min first-contact SLA + supervisor alerts",
    ],
  },
  {
    name: "Zoho SalesIQ",
    role: "CRM Plus · Live chat + AR/EN chatbot",
    owner: "Marketing + Support",
    bullets: [
      "Website & mobile chat",
      "FAQ + lead qualification",
      "Appointment intent flow",
      "Handover to live agent",
      "Creates Leads in Zoho CRM",
    ],
  },
  {
    name: "Zoho Desk",
    role: "CRM Plus · Support & complaints",
    owner: "Customer Support",
    bullets: [
      "Tickets by branch + category + service",
      "SLA & escalation rules",
      "Desk CSAT after close",
      "Linked to CRM patient records",
      "Channels: email, chat, WA, call, web, social",
    ],
  },
  {
    name: "Marketing Automation",
    role: "CRM Plus · Journeys & reactivation",
    owner: "Marketing",
    bullets: [
      "Appointment reminder journeys (24h + 2h)",
      "Inactive patient reactivation (6 months)",
      "Promotional & health awareness",
      "Campaign approval workflow",
      "Segments: VIP, branch, no-show. Health segments need DPO/legal OK",
    ],
  },
  {
    name: "Zoho Social",
    role: "CRM Plus · Social publishing & inbox",
    owner: "Social Media",
    bullets: [
      "Post scheduling & approvals",
      "Facebook, Instagram, LinkedIn, X, TikTok, Snapchat, YouTube, GBP, Threads, Pinterest",
      "Branch page tracking",
      "Snapchat publishing on Zoho Social Standard+; leads via LeadChain",
      "Performance reports",
    ],
  },
  {
    name: "Zoho Projects",
    role: "CRM Plus · Replace Asana",
    owner: "Marketing / IT / Ops",
    bullets: [
      "Campaign briefs & creative approval",
      "IT & operations templates",
      "Milestones, deadlines, time tracking",
      "Attachments & versioning",
      "Project dashboards",
    ],
  },
  {
    name: "Zoho Analytics",
    role: "CRM Plus · CEO & KPI dashboards",
    owner: "Management",
    bullets: [
      "CEO / Management / Branch packs",
      "Lead conversion & call center",
      "Appointment show rate",
      "Campaign ROI / ROAS / CPA",
      "Support & reactivation KPIs",
    ],
  },
  {
    name: "Zoho Cliq",
    role: "Questionnaire only · not in BRD table",
    owner: "Support + Ops",
    bullets: [
      "Q20.10 asks for Cliq notifications",
      "Add Cliq to the BRD before signature",
      "SLA breach, unassigned, HIS error alerts",
    ],
  },
];

export const integrations = [
  {
    system: "HIS C-Med",
    direction: "Bi-directional",
    data: "MRN, appointments, visits (non-clinical)",
    method: "REST API + middleware",
  },
  {
    system: "Meta / Google / TikTok / Snapchat / LinkedIn",
    direction: "In → CRM",
    data: "Lead Ads + UTM",
    method: "Zoho LeadChain",
  },
  {
    system: "X",
    direction: "In → CRM",
    data: "Leads",
    method: "Not LeadChain — capture method to confirm",
  },
  {
    system: "Website / Landing pages",
    direction: "In → CRM",
    data: "Forms, abandoned booking",
    method: "Webforms / MA LPs / Webhooks",
  },
  {
    system: "Mobile App",
    direction: "Bi-directional",
    data: "Leads, appt requests, confirmations, push",
    method: "Client APIs + middleware (app never stores Zoho tokens)",
  },
  {
    system: "Grandstream / AI Call Center",
    direction: "Bi-directional",
    data: "CDR, recordings, click-to-call, missed calls",
    method: "CTI / Telephony API",
  },
  {
    system: "WhatsApp AI",
    direction: "Bi-directional",
    data: "Leads, booking, reminders, campaigns",
    method: "Provider API + webhooks",
  },
  {
    system: "SMS Provider",
    direction: "Out from Zoho",
    data: "Reminders, transactional SMS",
    method: "SMS gateway via Deluge",
  },
];

export const leadStages = [
  "New",
  "Contacted",
  "Qualified",
  "Appointment Booked",
  "Visited",
  "Converted to Patient",
  "No-Show",
  "Lost",
  "Rebooked",
  "Cancelled",
];

export const lostReasons = [
  "No answer",
  "Not interested",
  "Price concern",
  "Booked with competitor",
  "Wrong number",
  "Service not available at branch",
];

export const officialTimeline =
  "Client-facing plan = BRD phases 0–11, about 19 weeks. Calendar dates are agreed at kickoff. Questionnaire 2–4 weeks is not the BRD timeline.";

export const brdTextIssues = [
  "Terms §2 says the BRD is for use across four CRs, while Out of Scope excludes sister companies, branches, or other commercial registrations.",
  "Support is written as “thirty (90) calendar days”. The words and the number disagree. This guide uses 90 days.",
  "Client name, CR number, address, Issued To, and the UAT Period field are blank in the working BRD.",
  "Phase 11 is titled Testing & UAT, but its content is go-live and support. Phase 3 has the typo “onfigure”.",
  "Questionnaire expects 2–4 weeks and a June / mid-July 2026 go-live. The BRD is about 19 weeks. Calendar dates are agreed at kickoff.",
];

export const socialSupportMatrix = [
  "Publishing: Facebook, Instagram, LinkedIn, X, TikTok, Snapchat, YouTube, Google Business Profile, Threads, Pinterest.",
  "Inbox: Facebook, Instagram, LinkedIn, X, Google Business Profile, YouTube, TikTok, WhatsApp, Threads. Snapchat and Pinterest are not in the Zoho Social inbox list.",
  "Reports: Facebook, Instagram, LinkedIn, X, YouTube, TikTok, Google Business Profile, Pinterest, Threads. Snapchat reports are not supported.",
  "Snapchat publishing (Stories and Spotlight) is on Zoho Social Standard and above. Snapchat lead ads still enter CRM via LeadChain.",
];

export const brdControls = [
  "Only written BRD scope counts. Any extra work needs a signed Change Request with cost and time.",
  "Client replies to formal requests within 5 business days. Client delay extends the timeline by the same period.",
  "UAT Success Criteria must be approved by both parties before UAT starts.",
  "UAT is 14 calendar days. The project is accepted if the client approves in writing, the period ends with no material feedback, or the client starts using the system.",
  "Training: one remote session per BRD app, 1–2 hours, then a signed Training Completion Record.",
  "Up to 2 on-site visits in Riyadh. Extra visits, or visits outside Riyadh, are SAR 500 per day.",
  "After handover the client changes admin passwords and reviews permissions.",
  "Support is 90 calendar days of in-scope fixes only. There is no separate 30-day hypercare in the BRD.",
  "Project Closure Certificate is issued at handover.",
];

export const roadmap = [
  {
    phase: "0",
    name: "Prerequisites & Access",
    weeks: "Week 0",
    focus: "Accounts, APIs, master data, security sign-off",
  },
  {
    phase: "1",
    name: "Zoho CRM Core",
    weeks: "4 weeks",
    focus: "Modules, stages, assignment, duplicates, branch model",
  },
  {
    phase: "2",
    name: "Integrations Hub",
    weeks: "2 weeks",
    focus: "Lead ads, web/app, HIS, call center, WA, SMS",
  },
  {
    phase: "3",
    name: "Zoho Desk",
    weeks: "2 weeks",
    focus: "Tickets, SLA, branch routing, CRM link",
  },
  {
    phase: "4",
    name: "SalesIQ Chatbot",
    weeks: "2 weeks",
    focus: "AR/EN chat, FAQ, lead create, agent handover",
  },
  {
    phase: "5",
    name: "Marketing Automation",
    weeks: "2 weeks",
    focus: "Segments, reminders, reactivation journeys",
  },
  {
    phase: "6",
    name: "Zoho Social",
    weeks: "1 week",
    focus: "Scheduling, approvals, supported channels",
  },
  {
    phase: "7",
    name: "Zoho Projects",
    weeks: "1 week",
    focus: "Replace Asana — Marketing/IT/Ops templates",
  },
  {
    phase: "8",
    name: "Zoho Analytics",
    weeks: "1 week",
    focus: "CEO + branch + marketing + support dashboards",
  },
  {
    phase: "9",
    name: "Data Migration",
    weeks: "2 weeks",
    focus: "Excel/HIS non-clinical import + dedupe",
  },
  {
    phase: "10–11",
    name: "Training, UAT, Go-Live",
    weeks: "2 weeks",
    focus: "AR/EN training, UAT 14 days, handover, 90-day in-scope support",
  },
];

export type ImplementSection = {
  id: string;
  title: string;
  intro: string;
  steps: string[];
};

export const implementSections: ImplementSection[] = [
  {
    id: "week-0",
    title: "Week 0 — CRM Plus prerequisites",
    intro: "Blockers. Confirm Zoho CRM Plus suite access before any config.",
    steps: [
      "Confirm requirements first: walk /requirements with the client and close REQ-01 to REQ-22",
      "Confirm Zoho CRM Plus org + data center approved by client IT; enable BRD apps: CRM, MA, Desk, SalesIQ, Social, Projects, Analytics. Cliq only after BRD add.",
      "Create admins: Hallek + Digital Director + IT Manager",
      "Enable Audit Log, field encryption, export restrictions",
      "Timezone Asia/Riyadh · Currency SAR · Languages AR + EN",
      "Collect 28-branch master list (code, city, type, languages)",
      "Collect service catalog per branch + 30–50 user list with roles",
      "Collect API docs/sandbox: C-Med, App, Website, CC, WhatsApp AI, SMS",
      "Ad account admin for Meta/Google/TikTok/Snapchat/LinkedIn (LeadChain). Confirm X capture method separately.",
      "Security workshop: PHI boundary, National ID masking, export approval, PDPL consent wording",
      "Confirm Payments 1+2 (50%) received before full-scale Zoho build",
    ],
  },
  {
    id: "crm",
    title: "Phase 1 — Zoho CRM foundation",
    intro: "Build the operational heart of the solution first.",
    steps: [
      "Roles: Admin, VP Read-Only, Branch Manager, Call Center Agent, Marketing, Operations, Support, Business Development",
      "Create Branches (territories or custom module) for all 28 locations",
      "Map users to home branch; sharing: agents = assigned only; managers = branch; VP = all",
      "Lead fields: Mobile, National ID, Branch, Service, Language, UTM/Campaign, Lost Reason, Consent flags",
      "Contact fields: MRN read-only, Segment, Last Visit, Inactive formula (6 months)",
      "Custom module Appointments: status Booked/Confirmed/Rejected/Cancelled/No-Show/Rescheduled/Completed",
      "Pipeline stages: New → Contacted → Qualified → Appointment Booked → Visited → Converted (+ terminals)",
      "Blueprint: Lost Reason required; Branch+Service before Qualified",
      "Duplicate rules: Mobile + National ID (+ MRN on Contacts)",
      "Assignment: Branch + Service + Language → round-robin inside working hours; fallback Unassigned queue + supervisor alert. Cliq only if added to the BRD.",
      "Workflow: Lead created → First Contact Due = Now+5m + Task + notify",
      "Workflow: SLA breach escalate to Branch Manager",
      "Reports: leads by source/branch, SLA breach, funnel, lost reasons, agent response",
    ],
  },
  {
    id: "leads",
    title: "Lead capture — kill Excel",
    intro: "Automate every digital source into CRM within minutes.",
    steps: [
      "Install LeadChain; connect Meta, Google Lead Forms, TikTok, Snapchat, LinkedIn. X is not a LeadChain source.",
      "Map ad form fields → CRM; force Branch + Service + Language on every form",
      "Test 1 lead per channel → assignment fires < 1 minute",
      "Website/landing: CRM webforms or webhook Deluge createLeadFromWeb",
      "Hidden fields: Branch Code, UTM_*, Landing URL, Consent",
      "Mobile app: POST leads / appointment-requests / abandoned-bookings → CRM",
      "Retire Meta Excel download SOP; publish new Marketing SOP",
    ],
  },
  {
    id: "his",
    title: "HIS C-Med integration",
    intro: "Bi-directional, non-clinical only. Middleware recommended.",
    steps: [
      "Workshop with C-Med vendor: patient search, appt request, status, cancel/rebook, visit close",
      "Signed field-mapping sheet (IT + Hallek)",
      "Agree middleware owner: Hallek or C-Med vendor. Middleware handles auth, retry, secrets, logging. Not a BRD-named Zoho product.",
      "CRM → HIS: appointment REQUEST only",
      "HIS → CRM: MRN, appointment status, visit completed dates",
      "On Confirmed or MRN created: convert Lead → Contact; set MRN read-only",
      "Integration Errors module + supervisor alerts. Cliq only if added to the BRD.",
      "Sandbox matrix: book / confirm / cancel / no-show / rebook / repeat patient",
    ],
  },
  {
    id: "channels",
    title: "Call center · WhatsApp · SMS",
    intro: "Close the contact loop for agents and patients.",
    steps: [
      "PhoneBridge/CTI: click-to-call from CRM; map DIDs → branches",
      "Missed call → Lead or Task; store recording URL on activity",
      "WhatsApp AI: templates AR/EN for reminders, rebook, reactivation, promo",
      "Inbound WA → create/update Lead; opt-out stops marketing",
      "SMS gateway Deluge sendSMS for transactional reminders",
      "CRM enrols MA on HIS confirm. MA sends 24h + 2h reminders by branch/service (SMS + WhatsApp; email non-urgent; call-center task if needed)",
      "App push via middleware for campaign/reminder events",
    ],
  },
  {
    id: "desk-siq",
    title: "Desk + SalesIQ",
    intro: "Support tickets and bilingual chatbot.",
    steps: [
      "Desk departments: Appointment, Billing, Complaints, Service Info, Feedback",
      "Assign tickets by Branch + Category + Service; SLA + escalation",
      "CSAT on close; sync contacts with CRM",
      "SalesIQ on website + mobile WebView",
      "AR + EN bots: FAQ → qualify → CRM lead → HIS availability via middleware (Q11.8) → handover. Hallek writes scripts from client FAQs.",
      "Offline form + business hours",
    ],
  },
  {
    id: "ma-social-projects",
    title: "MA · Social · Projects",
    intro: "Growth channels and internal delivery.",
    steps: [
      "MA segments: Inactive 6m, no-show, VIP, branch audiences (chronic only after DPO/legal OK)",
      "Journeys: No-Show rebook, Inactive reactivation, Post-visit, Health awareness",
      "Campaign approval: Marketing Manager + Department Head",
      "Zoho Social publishing: Facebook, Instagram, LinkedIn, X, TikTok, Snapchat, YouTube, GBP, Threads, Pinterest. Inbox: Facebook, Instagram, LinkedIn, X, TikTok, YouTube, GBP, Threads. Snapchat inbox and reports are not supported. Pinterest has reports, no inbox.",
      "Post scheduling + approval workflow; branch pages where separate",
      "Projects templates: Campaign brief→creative→approve→publish; IT CR; Ops checklist",
      "Migrate open Asana tasks once; freeze Asana on cutover",
    ],
  },
  {
    id: "analytics-golive",
    title: "Analytics · Migration · Go-Live",
    intro: "Visibility, data cutover, and handover.",
    steps: [
      "Dashboards: CEO, Management, Branch, Marketing, Conversion, CC, Appt, Reactivation, ROI, Social, Support",
      "KPIs: leads, conversion, CPA, ROAS, show rate, retention, answer rate, ROI",
      "Client fills Hallek CSV templates. Cleansing is client-owned per BRD, even though the questionnaire asked for cleaning. Duplicate check on import stays in scope.",
      "Import ready files: leads, non-clinical patients, campaign lists, support history, social/contact data where provided",
      "Trial import 100 → full import; Branch Manager sign-off",
      "Training: one remote session per BRD app, 1–2 hours, AR+EN, recorded, then Training Completion Record",
      "Approve UAT Success Criteria, then UAT 14 calendar days from Readiness Notice",
      "UAT scripts: Meta→assign→call→HIS→reminders; missed call; chatbot; branch filter; clinical block; opt-out; export deny",
      "Go-live: freeze Excel; enable prod connectors; 90-day in-scope support; Closure Certificate",
    ],
  },
];

export const nav = [
  { href: "/", label: "Overview" },
  { href: "/requirements", label: "Requirements" },
  { href: "/plan", label: "Plan & Tasks" },
  { href: "/solution", label: "CRM Plus Solution" },
  { href: "/architecture", label: "Architecture" },
  { href: "/flows", label: "Flows" },
  { href: "/build", label: "Zoho Build" },
  { href: "/blueprints", label: "Blueprints" },
  { href: "/apps", label: "Apps & Integrations" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/payments", label: "Payments" },
  { href: "/implement", label: "Implement" },
  { href: "/checklist", label: "Checklist" },
];
