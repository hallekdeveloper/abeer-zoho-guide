/** Zoho CRM Plus — complete Al Abeer solution reference */

export const crmPlusIntro = {
  platform: "Zoho CRM Plus",
  meaning:
    "One suite under a single login: CRM + marketing + support + projects + analytics. Al Abeer uses CRM Plus as the patient-engagement platform. C-Med HIS and Grandstream stay outside and integrate in.",
  enableApps: [
    "Zoho CRM",
    "Zoho Marketing Automation",
    "Zoho Campaigns",
    "Zoho Desk",
    "Zoho SalesIQ",
    "Zoho Social",
    "Zoho Projects",
    "Zoho Analytics",
    "Zoho Survey",
    "Zoho Cliq",
    "Zoho WorkDrive (docs/SOPs)",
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
    apps: ["Marketing Automation", "Campaigns", "Social", "Survey"],
    job: "Reminders, reactivation journeys, social posts, CSAT surveys",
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
    apps: ["Projects", "WorkDrive", "Cliq"],
    job: "Replace Asana; store SOPs; SLA / integration alerts",
  },
];

export const externalSystems = [
  {
    name: "HIS C-Med",
    what: "Hospital Information System (Calmove) — clinical + confirmed appointments + MRN",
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
    name: "Meta / Google / TikTok / Snap / LinkedIn",
    what: "Paid lead ads",
    zohoLink: "LeadChain → CRM Leads (kill Excel download)",
  },
];

export const e2eFlowSteps = [
  "Lead enters Zoho CRM (LeadChain / form / SalesIQ / WhatsApp / missed call)",
  "CRM assigns by Branch + Service + Language → 5-minute First Call task",
  "Agent qualifies in CRM → Appointment Request record",
  "Middleware pushes request to C-Med HIS → HIS confirms",
  "CRM updates status + MRN; Lead converts to Contact (Patient)",
  "Marketing Automation sends 24h + 2h reminders (WhatsApp / SMS)",
  "Issues → Zoho Desk ticket linked to CRM Contact + CSAT (Survey)",
  "Inactive 6 months → MA reactivation journey",
  "Internal work in Zoho Projects; leadership views Zoho Analytics; alerts in Cliq",
];

export const releaseMap = [
  {
    release: "R1 — Lead-to-Patient Core",
    crmPlus: "CRM + Cliq",
    external: "HIS C-Med, Grandstream, website/app booking",
  },
  {
    release: "R2 — Acquisition & Support",
    crmPlus: "CRM + SalesIQ + Desk",
    external: "Lead ads (LeadChain), WhatsApp AI",
  },
  {
    release: "R3 — Engagement & Social",
    crmPlus: "Marketing Automation + Campaigns + Social + CRM",
    external: "SMS provider",
  },
  {
    release: "R4 — Work & Analytics",
    crmPlus: "Projects + Analytics",
    external: "Ad-spend / HIS aggregates (approved)",
  },
  {
    release: "Final — Cutover",
    crmPlus: "All enabled CRM Plus apps",
    external: "Migration, training, UAT, go-live",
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
      "Roles: Admin, VP RO, Branch Manager, CC Agent, Marketing, Operations, Support",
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
      "Optional appointment intent → HIS availability via middleware",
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
      "Channels: email, web, chat, WhatsApp, call",
      "Assign by Branch + Category + Service (use Branch field — not 28 departments)",
      "SLA + escalate Branch Manager → AVP",
      "Sync Contact with CRM; related list on patient",
      "CSAT / Survey on ticket close",
      "Grandstream missed/escalated calls → Desk ticket when needed",
    ],
  },
  {
    app: "Zoho Marketing Automation",
    suite: "CRM Plus · Marketing",
    micro: [
      "Sync module = Contacts (set once — hard to change)",
      "Segments: Inactive 6m, No-Show, VIP, branch (chronic only after legal OK)",
      "Journey: Confirmed appointment → 24h + 2h reminders",
      "Journey: No-Show rebook",
      "Journey: Inactive reactivation WA→SMS→Email→Call task",
      "Journey: Post-visit / health awareness",
      "Campaign approval: Marketing Manager → Department Head",
      "Use Campaigns app for simple email blasts if needed",
    ],
  },
  {
    app: "Zoho Social",
    suite: "CRM Plus · Marketing",
    micro: [
      "Connect supported accounts (FB, IG, LinkedIn, X, GBP, etc.)",
      "Post scheduling + approval workflow",
      "Inbox where platform supports it",
      "Branch pages when separately managed",
      "Snapchat publishing = native app; leads still via LeadChain → CRM",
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
      "Connect CRM (+ Desk / MA / Social)",
      "Dashboards: CEO, Management, Branch, Marketing, Conversion, CC, Appt, Reactivation, ROI, Social, Support",
      "KPIs: leads, conversion, CPA, ROAS, show rate, retention, answer rate",
      "Role access: CEO/VP all; Branch Manager own branch",
      "HIS: non-clinical aggregates only",
    ],
  },
  {
    app: "Zoho Survey + Cliq",
    suite: "CRM Plus · Marketing / Communication",
    micro: [
      "Survey: post-ticket CSAT + optional post-visit feedback",
      "Cliq channels: #sla-breach #unassigned-leads #integrations",
      "Wire workflows to post Cliq messages on SLA / HIS errors",
    ],
  },
];
