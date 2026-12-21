/** Zoho CRM Plus — complete Al Abeer solution reference */

export const crmPlusIntro = {
  platform: "Zoho CRM Plus",
  meaning:
    "One suite under a single login: CRM + marketing + support + projects + analytics. Al Abeer uses CRM Plus as the patient-engagement platform. C-Med HIS and Grandstream stay outside and integrate in.",
  enableApps: [
    "Zoho CRM",
    "Zoho Marketing Automation",
    "Zoho Desk",
    "Zoho SalesIQ",
    "Zoho Social",
    "Zoho Projects",
    "Zoho Analytics",
    "Zoho Cliq — questionnaire Q20.10; add to BRD before signature",
  ],
};

export const crmPlusPillars = [
  {
    pillar: "Sales",
    apps: ["CRM", "SalesIQ"],
    job: "Leads, 5-min SLA, branch assignment, AR/EN chat → CRM lead",
  },
  {
    pillar: "Marketing",
    apps: ["Marketing Automation", "Social"],
    job: "Reminders, reactivation journeys, social posts. Desk CSAT covers ticket surveys.",
  },
  {
    pillar: "Support",
    apps: ["Desk"],
    job: "Complaints / tickets by branch + category + service, SLA, CRM link",
  },
  {
    pillar: "Analytics",
    apps: ["Analytics"],
    job: "CEO, branch, marketing, call center, appointment, ROI dashboards",
  },
  {
    pillar: "Team",
    apps: ["Projects", "Cliq"],
    job: "Replace Asana; SLA / integration alerts. Cliq is pending BRD add.",
  },
];

export const externalSystems = [
  {
    name: "HIS C-Med",
    what: "Hospital Information System C-Med — clinical + confirmed appointments + MRN",
    zohoLink: "Middleware ↔ CRM Appointments / Contacts (non-clinical only)",
  },
  {
    name: "Grandstream",
    what: "IP-PBX / call center phones — queues, agents, recordings",
    zohoLink: "CTI / PhoneBridge ↔ CRM Calls + missed-call Leads/Tasks; Desk tickets",
  },
  {
    name: "WhatsApp AI provider",
    what: "Third-party WhatsApp bot + templates",
    zohoLink: "Webhooks → CRM Leads; templates for reminders / campaigns",
  },
  {
    name: "SMS provider",
    what: "Transactional SMS gateway",
    zohoLink: "Deluge / MA → reminders",
  },
  {
    name: "Website / Landing / Mobile app",
    what: "Patient acquisition channels",
    zohoLink: "Webforms / middleware → CRM (never store Zoho OAuth in app)",
  },
  {
    name: "Meta / Google / TikTok / Snapchat / LinkedIn",
    what: "Paid lead ads. X is a lead source but is not a LeadChain platform.",
    zohoLink: "LeadChain → CRM for Meta, Google Lead Forms, TikTok, Snapchat, LinkedIn. X needs a separate capture method.",
  },
];

export const e2eFlowSteps = [
  "Lead enters Zoho CRM (LeadChain / form / SalesIQ / WhatsApp / missed call)",
  "CRM assigns by Branch + Service + Language → 5-minute First Call task",
  "Agent qualifies in CRM → Appointment Request record",
  "Middleware pushes request to C-Med HIS → HIS confirms",
  "CRM updates status; on HIS Confirmed or MRN, Lead converts to Contact (Patient)",
  "CRM enrols Marketing Automation; MA sends 24h + 2h reminders (WhatsApp / SMS / call task)",
  "Issues → Zoho Desk ticket linked to CRM Contact + Desk CSAT",
  "Inactive 6 months → MA reactivation journey",
  "Internal work in Zoho Projects; leadership views Zoho Analytics. Cliq alerts only if Cliq is added to the BRD.",
];

export const releaseMap = [
  {
    release: "BRD Phase 0–1 — Prerequisites + Zoho CRM",
    crmPlus: "CRM",
    external: "Branch, user, and service lists",
  },
  {
    release: "BRD Phase 2 — Integrations",
    crmPlus: "CRM",
    external: "HIS C-Med, website/app, Grandstream, WhatsApp AI, SMS, lead ads",
  },
  {
    release: "BRD Phase 3–4 — Desk + SalesIQ",
    crmPlus: "Desk + SalesIQ",
    external: "Support channels and website/app chat",
  },
  {
    release: "BRD Phase 5–6 — Marketing Automation + Social",
    crmPlus: "Marketing Automation + Social",
    external: "SMS / WhatsApp reminders and social accounts",
  },
  {
    release: "BRD Phase 7–11 — Projects, Analytics, migration, UAT, go-live",
    crmPlus: "Projects + Analytics + all BRD apps",
    external: "Ready client data, training, UAT, handover",
  },
];

export const microByApp: {
  app: string;
  suite: string;
  micro: string[];
}[] = [
  {
    app: "Zoho CRM",
    suite: "CRM Plus · Sales",
    micro: [
      "Enable CRM in CRM Plus dashboard",
      "Roles: Admin, VP RO, Branch Manager, CC Agent, Marketing, Operations, Support, Business Development",
      "Custom module Branches — import 28 locations",
      "Lead fields: Mobile, National_ID, Preferred_Branch, Service_Interest, Preferred_Language, UTM_*, Lost_Reason, Consent_*, First_Contact_Due, SLA_Breached",
      "Contact fields: MRN (RO), HIS_Patient_ID (RO), Patient_Segment, Last_Visit_Date, Inactive_Patient (180 days)",
      "Custom modules: Appointments, Visit_History, Integration_Errors",
      "Pipeline + Blueprint BP_Lead_Journey + BP_Appointment_Lifecycle",
      "Duplicate: Mobile + National_ID (+ MRN on Contacts)",
      "Assignment AR_Lead_Branch_Service_Language + Unassigned fallback",
      "WF_Lead_Created_Set_SLA · WF_Lead_SLA_Breach · convert on HIS confirm",
      "LeadChain + webforms + PhoneBridge (Grandstream)",
    ],
  },
  {
    app: "Zoho SalesIQ",
    suite: "CRM Plus · Sales",
    micro: [
      "Embed on website + mobile WebView",
      "AR bot + EN bot: FAQ → qualify → create CRM Lead",
      "Appointment intent → HIS availability via middleware (Q11.8 = Yes)",
      "Handover to live agent by language / branch",
      "Offline form + KSA business hours",
      "Reports: chat volume, containment, handover rate",
    ],
  },
  {
    app: "Zoho Desk",
    suite: "CRM Plus · Support",
    micro: [
      "Departments: Appointment, Billing, Complaints, Service Info, Feedback",
      "Channels: email, web, chat, WhatsApp, call, social",
      "Assign by Branch + Category + Service (use Branch field — not 28 departments)",
      "SLA + escalate Branch Manager → AVP",
      "Sync Contact with CRM; related list on patient",
      "Desk built-in CSAT on ticket close",
      "Grandstream missed/escalated calls → Desk ticket when needed",
    ],
  },
  {
    app: "Zoho Marketing Automation",
    suite: "CRM Plus · Marketing",
    micro: [
      "Sync module = Contacts (set once — hard to change)",
      "Segments: Inactive 6m, No-Show, VIP, branch (chronic only after legal OK)",
      "Journey: Confirmed appointment → 24h + 2h reminders, filtered by branch / service / doctor / segment",
      "Journey: Abandoned booking / form follow-up",
      "Journey: New-lead nurture by email, WhatsApp, and SMS when Marketing owns follow-up",
      "Push confirmations, reminders, and offers to the mobile app via middleware",
      "Journey: No-Show rebook",
      "Journey: Inactive reactivation WA→SMS→Email→Call task",
      "Journey: Post-visit / health awareness",
      "Campaign approval: Marketing Manager → Department Head",
      "Email campaigns run in Marketing Automation. Zoho Campaigns is not in the BRD.",
    ],
  },
  {
    app: "Zoho Social",
    suite: "CRM Plus · Marketing",
    micro: [
      "Connect Facebook, Instagram, LinkedIn, X, TikTok, Snapchat, YouTube, Google Business Profile, Threads, Pinterest",
      "Post scheduling + approval workflow",
      "Inbox: Facebook, Instagram, LinkedIn, X, TikTok, YouTube, GBP, Threads. Snapchat and Pinterest have no inbox.",
      "Reports: all listed publishing channels except Snapchat",
      "Branch pages when separately managed",
      "Snapchat publishing is available in Zoho Social on Standard and above. Snapchat leads still enter CRM via LeadChain.",
    ],
  },
  {
    app: "Zoho Projects",
    suite: "CRM Plus · Team",
    micro: [
      "Templates: Campaign brief→creative→approve→publish",
      "Templates: IT change request; Ops checklist",
      "Approvals, milestones, notifications, attachments, time tracking",
      "Migrate open Asana tasks once → freeze Asana",
    ],
  },
  {
    app: "Zoho Analytics",
    suite: "CRM Plus · Analytics",
    micro: [
      "Connect CRM, Desk, MA, Social, HIS non-clinical aggregates, ad spend, and call / app / website / WhatsApp records already stored in CRM",
      "Dashboards: CEO, Management, Branch, Marketing, Conversion, CC, Appt, Reactivation, ROI, Social, Support",
      "KPIs: leads, conversion, CPA, ROAS, show rate, retention, answer rate",
      "Role access: CEO/VP all; Branch Manager own branch",
      "HIS: non-clinical aggregates only",
    ],
  },
  {
    app: "Zoho Cliq",
    suite: "Questionnaire Q20.10 · pending BRD add",
    micro: [
      "Cliq is requested in the questionnaire and is not in the BRD scope table",
      "Add Cliq to the BRD before signature, or drop internal Cliq alerts",
      "If approved: #sla-breach #unassigned-leads #integrations",
    ],
  },
];
