/** Client-ready delivery plan and task list. Create Zoho / project tasks from these IDs. */

export type PlanTask = {
  id: string;
  title: string;
  owner: "Hallek" | "Client" | "Joint";
  source: string;
  output: string;
};

export type PlanPhase = {
  id: string;
  name: string;
  when: string;
  goal: string;
  tasks: PlanTask[];
};

export const planIntro = {
  title: "Requirements first, then tasks",
  use: "Use this page with the client. Confirm Requirements, collect open inputs, then create tasks from the IDs below.",
  first: "Do not start Zoho configuration until REQ tasks are closed or parked as Change Requests.",
};

export const planPhases: PlanPhase[] = [
  {
    id: "req",
    name: "Phase REQ — Requirements confirmation",
    when: "Now — before any build",
    goal: "Agree the written scope, close conflicts, and collect missing inputs.",
    tasks: [
      {
        id: "REQ-01",
        title: "Confirm signed BRD, PO, and Payments 1+2 status",
        owner: "Joint",
        source: "BRD payments / C-07",
        output: "Commercial gate written down: signed / not signed, paid / not paid",
      },
      {
        id: "REQ-02",
        title: "Confirm client owners: Digital Director, IT Manager, AVP/EVP approvers",
        owner: "Client",
        source: "Q23.3–Q23.6",
        output: "Named contacts and approval path",
      },
      {
        id: "REQ-03",
        title: "Walk through BRD + questionnaire coverage with the client",
        owner: "Joint",
        source: "Requirements page",
        output: "Client agrees Covered items",
      },
      {
        id: "REQ-04",
        title: "Confirm hospital vs clinic vs dental vs optical workflow differences",
        owner: "Client",
        source: "Q1.3 / C-01",
        output: "One process, or a written hospital difference list",
      },
      {
        id: "REQ-05",
        title: "Confirm Lead → Patient moment: HIS confirm or MRN, not only Qualified",
        owner: "Joint",
        source: "Q2.7 / Q2.8 / C-02",
        output: "Signed conversion rule",
      },
      {
        id: "REQ-06",
        title: "Confirm timeline: BRD ~19 weeks, not questionnaire 2–4 weeks",
        owner: "Joint",
        source: "Q23.1 / BRD / C-03",
        output: "Agreed phase dates",
      },
      {
        id: "REQ-07",
        title: "Confirm data cleaning: client-owned, or raise a Change Request",
        owner: "Joint",
        source: "Q19.8 / BRD / C-04",
        output: "Decision recorded",
      },
      {
        id: "REQ-08",
        title: "Confirm which social networks Zoho Social will manage",
        owner: "Joint",
        source: "Q13 / C-05",
        output: "Confirmed Social plan and inbox limits per channel",
      },
      {
        id: "REQ-09",
        title: "Confirm health-segment marketing with DPO / legal",
        owner: "Client",
        source: "Q5.13 / Q12.16 / C-06",
        output: "Allowed segments for CRM campaigns",
      },
      {
        id: "REQ-10",
        title: "Collect 28-branch list, services per branch, and 30–50 users",
        owner: "Client",
        source: "Q1.2 / Q17 / Q18",
        output: "Master data pack",
      },
      {
        id: "REQ-11",
        title: "Collect C-Med hosting type, API docs, sandbox, vendor contact",
        owner: "Client",
        source: "Q3.3 / Q6.1",
        output: "HIS integration pack",
      },
      {
        id: "REQ-12",
        title: "Collect website and mobile app API docs",
        owner: "Client",
        source: "Q8.1–Q8.2",
        output: "Web / app integration pack",
      },
      {
        id: "REQ-13",
        title: "Collect Grandstream API / CTI docs and confirm no AI switch in this phase",
        owner: "Client",
        source: "Q9",
        output: "Call center pack",
      },
      {
        id: "REQ-14",
        title: "Name WhatsApp AI provider and SMS provider, with API access",
        owner: "Client",
        source: "Q10 / Q12.17",
        output: "Messaging pack",
      },
      {
        id: "REQ-15",
        title: "Collect FAQ list so Hallek can write AR/EN chatbot scripts",
        owner: "Client",
        source: "Q11.13",
        output: "FAQ pack",
      },
      {
        id: "REQ-16",
        title: "Collect IT security rules, consent wording AR/EN, and sample data files",
        owner: "Client",
        source: "Q19 / Q22.8",
        output: "Security + sample data pack",
      },
      {
        id: "REQ-17",
        title: "Freeze the requirements checklist: Covered / Confirm / Open / CR",
        owner: "Joint",
        source: "Requirements page",
        output: "Signed requirements confirmation",
      },
      {
        id: "REQ-18",
        title: "Add Zoho Cliq to the BRD, or drop Cliq alerts and use CRM / email",
        owner: "Joint",
        source: "Q20.10 / BRD scope table",
        output: "Written Cliq decision",
      },
      {
        id: "REQ-19",
        title: "Name the middleware owner: Hallek or C-Med vendor",
        owner: "Joint",
        source: "BRD integrations / HIS",
        output: "Owner, hosting, and whether this stays inside fixed scope",
      },
      {
        id: "REQ-20",
        title: "Agree Desk SLA hours by category and priority",
        owner: "Client",
        source: "Q14 / open SLA",
        output: "First-response and resolution hours",
      },
      {
        id: "REQ-21",
        title: "Confirm X lead-capture method. LeadChain does not support X.",
        owner: "Joint",
        source: "Q4.1",
        output: "X capture design",
      },
      {
        id: "REQ-22",
        title: "Confirm whether C-Med can push webhooks, or polling is required",
        owner: "Joint",
        source: "Q3.3 / HIS sync",
        output: "Push or poll design",
      },
    ],
  },
  {
    id: "p0",
    name: "Phase 0 — Prerequisites",
    when: "After REQ sign-off and commercial gates",
    goal: "Open CRM Plus and switch on security.",
    tasks: [
      {
        id: "T-0.1",
        title: "Enable CRM Plus apps and create Hallek + client admins",
        owner: "Hallek",
        source: "BRD-01",
        output: "Org ready",
      },
      {
        id: "T-0.2",
        title: "Set Asia/Riyadh, SAR, AR+EN, audit log, encryption, export limits",
        owner: "Hallek",
        source: "Q22",
        output: "Security baseline",
      },
      {
        id: "T-0.3",
        title: "Issue migration templates and access checklist",
        owner: "Hallek",
        source: "Q19 / BRD",
        output: "Client templates sent",
      },
    ],
  },
  {
    id: "p1",
    name: "Phase 1 — Zoho CRM (4 weeks)",
    when: "BRD Phase 1",
    goal: "Lead-to-patient core inside CRM.",
    tasks: [
      {
        id: "T-1.1",
        title: "Create roles, sharing, and branch user groups",
        owner: "Hallek",
        source: "Q17",
        output: "Agents see assigned only; managers see branch",
      },
      {
        id: "T-1.2",
        title: "Create Branches module and import 28 locations",
        owner: "Hallek",
        source: "Q18",
        output: "28 branches live",
      },
      {
        id: "T-1.3",
        title: "Create Lead, Contact, Appointment, Visit History fields",
        owner: "Hallek",
        source: "Q4 / Q5 / Q7",
        output: "Non-clinical patient model",
      },
      {
        id: "T-1.4",
        title: "Build pipeline stages and lead blueprint",
        owner: "Hallek",
        source: "Q2.2",
        output: "Stages match questionnaire",
      },
      {
        id: "T-1.5",
        title: "Duplicate rules + assignment Branch + Service + Language",
        owner: "Hallek",
        source: "Q4.8 / Q4.9",
        output: "Auto-assign + 5-minute SLA",
      },
      {
        id: "T-1.6",
        title: "SLA workflows, supervisor alerts, and CRM reports. Cliq only if added to the BRD",
        owner: "Hallek",
        source: "Q20 / Q21",
        output: "Managers see delayed leads",
      },
    ],
  },
  {
    id: "p2",
    name: "Phase 2 — Integrations (2 weeks)",
    when: "BRD Phase 2",
    goal: "Stop Excel and connect HIS, web, app, calls, WhatsApp, SMS.",
    tasks: [
      {
        id: "T-2.1",
        title: "Connect LeadChain and website / landing forms",
        owner: "Hallek",
        source: "Q4",
        output: "Digital leads enter CRM automatically",
      },
      {
        id: "T-2.2",
        title: "HIS C-Med: request out, confirm / MRN / visits back",
        owner: "Joint",
        source: "Q6 / Q7",
        output: "Sandbox booking journey works",
      },
      {
        id: "T-2.3",
        title: "Mobile app leads, bookings, abandoned requests, push",
        owner: "Joint",
        source: "Q8",
        output: "App ↔ CRM via middleware",
      },
      {
        id: "T-2.4",
        title: "Grandstream click-to-call, logs, recordings, missed calls",
        owner: "Joint",
        source: "Q9",
        output: "Agents work from CRM",
      },
      {
        id: "T-2.5",
        title: "WhatsApp AI leads, booking, history, templates",
        owner: "Joint",
        source: "Q10",
        output: "WhatsApp creates / updates CRM",
      },
      {
        id: "T-2.6",
        title: "SMS provider for transactional reminders",
        owner: "Joint",
        source: "Q12.17",
        output: "SMS send works",
      },
    ],
  },
  {
    id: "p3",
    name: "Phase 3 — Zoho Desk (2 weeks)",
    when: "BRD Phase 3",
    goal: "Support tickets linked to patients.",
    tasks: [
      {
        id: "T-3.1",
        title: "Desk departments, channels, assignment, SLA, CSAT, CRM link",
        owner: "Hallek",
        source: "Q14",
        output: "Complaint journey works",
      },
    ],
  },
  {
    id: "p4",
    name: "Phase 4 — Zoho SalesIQ (2 weeks)",
    when: "BRD Phase 4",
    goal: "AR/EN chat that creates CRM leads.",
    tasks: [
      {
        id: "T-4.1",
        title: "Website + app chat, AR/EN bots, handover, CRM lead create",
        owner: "Hallek",
        source: "Q11",
        output: "Chat lead appears in CRM",
      },
    ],
  },
  {
    id: "p5",
    name: "Phase 5 — Marketing Automation (2 weeks)",
    when: "BRD Phase 5",
    goal: "Reminders, reactivation, and approved campaigns.",
    tasks: [
      {
        id: "T-5.1",
        title: "24h + 2h reminder journeys by branch / service",
        owner: "Hallek",
        source: "Q7.8–Q7.11",
        output: "Confirmed appointment sends reminders",
      },
      {
        id: "T-5.2",
        title: "Inactive, no-show, post-visit, promo, awareness journeys",
        owner: "Hallek",
        source: "Q12",
        output: "Journeys run on test patients",
      },
      {
        id: "T-5.3",
        title: "Campaign approval: Marketing Manager + Department Head",
        owner: "Hallek",
        source: "Q12.11",
        output: "Unapproved campaign cannot send",
      },
    ],
  },
  {
    id: "p6",
    name: "Phase 6 — Zoho Social (1 week)",
    when: "BRD Phase 6",
    goal: "Schedule and approve supported social posts.",
    tasks: [
      {
        id: "T-6.1",
        title: "Connect supported accounts, approval, inbox, branch pages, reports",
        owner: "Hallek",
        source: "Q13",
        output: "One approved post published",
      },
    ],
  },
  {
    id: "p7",
    name: "Phase 7 — Zoho Projects (1 week)",
    when: "BRD Phase 7",
    goal: "Replace Asana for Marketing, IT, and Operations.",
    tasks: [
      {
        id: "T-7.1",
        title: "Project templates, approvals, milestones, time tracking, Asana move",
        owner: "Hallek",
        source: "Q15",
        output: "Open work can run in Projects",
      },
    ],
  },
  {
    id: "p8",
    name: "Phase 8 — Zoho Analytics (1 week)",
    when: "BRD Phase 8",
    goal: "CEO and operations dashboards.",
    tasks: [
      {
        id: "T-8.1",
        title: "Build dashboard pack and role-based access",
        owner: "Hallek",
        source: "Q16 / Q21",
        output: "CEO dashboard matches CRM sample",
      },
    ],
  },
  {
    id: "p9",
    name: "Phase 9 — Data migration (2 weeks)",
    when: "BRD Phase 9",
    goal: "Import ready client data.",
    tasks: [
      {
        id: "T-9.1",
        title: "Receive ready CSV/Excel files and record counts",
        owner: "Client",
        source: "Q19",
        output: "Clean files in Hallek templates",
      },
      {
        id: "T-9.2",
        title: "Trial import, full import, duplicate check, branch sign-off",
        owner: "Joint",
        source: "Q19.10",
        output: "Migrated non-clinical data",
      },
    ],
  },
  {
    id: "p10",
    name: "Phase 10–11 — Training, UAT, go-live",
    when: "BRD Phases 10–11",
    goal: "Train, accept, and hand over.",
    tasks: [
      {
        id: "T-10.1",
        title: "AR/EN training per app, recorded, admin + end users",
        owner: "Hallek",
        source: "Q23.7–Q23.11",
        output: "Training record signed",
      },
      {
        id: "T-10.2",
        title: "UAT 14 calendar days, fixes in scope, go-live, closure",
        owner: "Joint",
        source: "BRD UAT",
        output: "UAT accepted + 90-day support starts",
      },
    ],
  },
];

export function planTaskCount() {
  return planPhases.reduce((n, p) => n + p.tasks.length, 0);
}
