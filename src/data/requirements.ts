/** Client requirements coverage: Hallek BRD + Al Abeer questionnaire */

export type ReqStatus =
  | "Covered"
  | "Confirm with client"
  | "Open input"
  | "Out of scope unless CR";

export type RequirementItem = {
  id: string;
  clientNeed: string;
  clientAnswer: string;
  status: ReqStatus;
  coverage: string;
  task: string;
};

export type RequirementSection = {
  id: string;
  number: string;
  title: string;
  source: "Questionnaire" | "BRD";
  items: RequirementItem[];
};

export const requirementSources = [
  {
    name: "Zoho CRM Plus Questionnaire",
    owner: "Client answers",
    use: "What Al Abeer asked for",
  },
  {
    name: "Business Requirements Document (BRD)",
    owner: "Hallek scope",
    use: "Official written scope, payments, and timeline",
  },
];

export const requirementRules = [
  "The BRD is the binding scope. Verbal requests are not in scope.",
  "Questionnaire answers explain the client need. If a questionnaire wish is outside the BRD, it needs a Change Request.",
  "HIS C-Med stays the source of truth for clinical data and confirmed appointments.",
  "Zoho CRM Plus stores non-clinical data only. MRN is read-only.",
  "Full-scale build starts after Payments 1+2 (50%) and after this requirements pack is confirmed.",
];

export const openConfirmations: RequirementItem[] = [
  {
    id: "C-01",
    clientNeed: "Hospital vs clinic workflow",
    clientAnswer:
      "Hospitals have a different workflow. Clinics are a little different.",
    status: "Confirm with client",
    coverage:
      "One CRM Plus model with Branch Type = Hospital / Clinic / Dental / Optical. Confirm if hospitals need extra stages.",
    task: "REQ-04",
  },
  {
    id: "C-02",
    clientNeed: "When a Lead becomes a Patient",
    clientAnswer:
      "One answer says convert after Qualified. Later answer: convert when appointment is confirmed OR MRN is created.",
    status: "Confirm with client",
    coverage:
      "Proposed rule: convert on HIS confirm OR MRN. After Qualified, create an appointment task only.",
    task: "REQ-05",
  },
  {
    id: "C-03",
    clientNeed: "Timeline",
    clientAnswer: "Questionnaire: 2–4 weeks, go-live June / mid-July 2026.",
    status: "Confirm with client",
    coverage:
      "BRD timeline is about 19 weeks in phases. The 2–4 week date is already past. Use BRD phases.",
    task: "REQ-06",
  },
  {
    id: "C-04",
    clientNeed: "Data cleaning",
    clientAnswer: "Questionnaire: Yes, they need data cleaning before migration.",
    status: "Out of scope unless CR",
    coverage:
      "BRD: client provides complete ready data. Hallek gives templates. Cleaning is a Change Request if Hallek must do it.",
    task: "REQ-07",
  },
  {
    id: "C-05",
    clientNeed: "Social networks",
    clientAnswer:
      "Facebook, Instagram, LinkedIn, X, TikTok, Snapchat, YouTube, Google Business Profile, Threads, Pinterest.",
    status: "Confirm with client",
        coverage:
      "Publishing is supported for the listed channels, including Snapchat on Standard+. Inbox and reports are limited: Snapchat has neither; Pinterest has reports and no inbox. Snapchat leads still enter CRM via LeadChain.",
    task: "REQ-08",
  },
  {
    id: "C-06",
    clientNeed: "Health segments in marketing",
    clientAnswer:
      "Diabetic, chronic, post-surgery, follow-up, VIP, dental, lab, optical.",
    status: "Confirm with client",
    coverage:
      "Non-clinical segments can be stored. Diabetic / chronic / post-surgery marketing needs DPO / legal OK.",
    task: "REQ-09",
  },
  {
    id: "C-07",
    clientNeed: "Signed commercial pack",
    clientAnswer: "BRD client legal fields and signatures are still blank in the working copy.",
    status: "Open input",
    coverage: "Need signed BRD, PO, Payment 1 (30%), and Payment 2 (20%) before full build.",
    task: "REQ-01",
  },
];

export const clientInputsNeeded = [
  "Signed BRD + PO + payment status",
  "28-branch master list: code, city, type, language, DID, WhatsApp number",
  "Service catalog per branch",
  "30–50 users with role and home branch",
  "HIS C-Med: cloud / on-premise / hybrid, API docs, sandbox, vendor contact",
  "Grandstream API / CTI docs",
  "Website and mobile app API docs",
  "WhatsApp AI provider name + API + WABA access",
  "SMS provider name + API",
  "Ad account admin: Meta, Google, TikTok, Snapchat, LinkedIn, X",
  "Social account list and admin access",
  "FAQ list for chatbot scripts (AR + EN)",
  "Sample Excel / CSV: leads, non-clinical patients, campaign lists, support history",
  "IT security requirements and consent wording AR + EN",
  "Asana export of open Marketing / IT / Ops work",
  "HIS webhook vs polling decision",
  "Desk SLA hours by category and priority",
  "Record counts to migrate",
  "Service catalogue and doctor list per branch",
  "Who writes chatbot scripts: Hallek from client FAQs",
  "Middleware owner: Hallek or C-Med vendor",
  "AI call center decision — Grandstream stays unless a Change Request is signed",
    "Zoho data centre / KSA residency confirmation",
  "Cliq in BRD, or CRM / email alerts instead",
  "X lead-capture method",
  "Post-discharge follow-up: confirm the HIS flag is non-clinical",
];

export const outOfScope = [
  "Clinical data in Zoho: diagnosis, prescriptions, lab results, treatment notes, medical history",
  "Data extraction, preparation, or cleansing — client provides ready data",
  "Sister companies or extra commercial registrations",
  "Integrations not listed in the BRD",
  "Custom development not written in the BRD",
  "Training on apps outside this scope",
  "Verbal requests not written in the BRD or a signed Change Request",
  "Zoho Campaigns, Zoho Survey, and Zoho WorkDrive — not in the BRD table",
  "Zoho Cliq until it is added to the BRD",
];

export const requirementSections: RequirementSection[] = [
  {
    id: "q1",
    number: "1",
    title: "Business overview",
    source: "Questionnaire",
    items: [
      {
        id: "Q1.1",
        clientNeed: "Medical group overview",
        clientAnswer:
          "3 hospitals + 25 clinics / dental / optical across KSA cities.",
        status: "Covered",
        coverage: "Solution is built for Al Abeer Medical Group, multi-city.",
        task: "REQ-03",
      },
      {
        id: "Q1.2",
        clientNeed: "Number of branches",
        clientAnswer: "28 branches.",
        status: "Open input",
        coverage: "CRM Branches module is planned. Full branch list is still needed.",
        task: "REQ-10",
      },
      {
        id: "Q1.3",
        clientNeed: "Same process in every branch?",
        clientAnswer: "Hospitals differ. Clinics differ a little.",
        status: "Confirm with client",
        coverage:
          "Proposed: one CRM Plus pipeline with Branch_Type = Hospital / Clinic / Dental / Optical. Extra hospital stages only if the client lists them.",
        task: "REQ-04",
      },
      {
        id: "Q1.4",
        clientNeed: "Departments using Zoho",
        clientAnswer:
          "Sales & Marketing, Call Center, Customer Support, Operations, Business Development.",
        status: "Covered",
        coverage: "Roles and CRM Plus apps map to these teams.",
        task: "T-1.1",
      },
      {
        id: "Q1.5",
        clientNeed: "Business goals",
        clientAnswer:
          "Convert leads, retain patients, automate marketing, digitalize manual work.",
        status: "Covered",
        coverage: "Lead-to-patient flow + reminders + reactivation.",
        task: "REQ-03",
      },
      {
        id: "Q1.6",
        clientNeed: "Main challenges",
        clientAnswer:
          "Lead conversion tracking, no single lead system, no automation.",
        status: "Covered",
        coverage: "One CRM pipeline, assignment, SLA, and reports.",
        task: "T-1.4",
      },
      {
        id: "Q1.7",
        clientNeed: "Replace or integrate?",
        clientAnswer: "Zoho will integrate with current systems. It will not replace HIS.",
        status: "Covered",
        coverage: "C-Med and Grandstream stay. Zoho integrates.",
        task: "T-2.2",
      },
    ],
  },
  {
    id: "q2",
    number: "2",
    title: "Current business workflow",
    source: "Questionnaire",
    items: [
      {
        id: "Q2.1",
        clientNeed: "Full lead journey",
        clientAnswer:
          "Lead from ads / web / WhatsApp / call → CRM → assign by service/location → contact in 5 min → HIS booking → visit → follow-up.",
        status: "Covered",
        coverage: "Flows page + CRM pipeline + HIS + reminders. Cancelled leads require a cancel reason.",
        task: "T-1.4",
      },
      {
        id: "Q2.2",
        clientNeed: "Lead stages",
        clientAnswer:
          "New, Contacted, Qualified, Appointment Booked, Visited, Converted to Patient, No-Show, Lost, Rebooked, Cancelled.",
        status: "Covered",
        coverage: "CRM pipeline uses these stages.",
        task: "T-1.4",
      },
      {
        id: "Q2.3",
        clientNeed: "Lost reasons",
        clientAnswer:
          "No answer, Not interested, Price concern, Booked with competitor, Wrong number, Service not available at branch.",
        status: "Covered",
        coverage: "Lost Reason picklist. Extra reasons only if client asks.",
        task: "T-1.3",
      },
      {
        id: "Q2.4",
        clientNeed: "Follow-up owners",
        clientAnswer:
          "Call Center: first contact. Marketing: nurture. Operations: confirmation + reminders.",
        status: "Covered",
        coverage:
          "Call Center first contact. Marketing nurture journeys by email / WhatsApp / SMS. Operations owns appointment confirmation and reminders.",
        task: "T-1.1",
      },
      {
        id: "Q2.5",
        clientNeed: "New patient process",
        clientAnswer:
          "Lead → qualify → book → first visit → MRN in HIS → CRM sync → post-visit campaign.",
        status: "Covered",
        coverage: "HIS sync + convert + post-visit journey.",
        task: "T-2.2",
      },
      {
        id: "Q2.6",
        clientNeed: "Existing patient process",
        clientAnswer:
          "Book via app / web / call / WhatsApp → reminders → visit → HIS update → CRM follow-up.",
        status: "Covered",
        coverage:
          "Existing patient books as a Contact. After HIS visit date/status sync, CRM starts the post-visit follow-up or next-appointment reminder.",
        task: "T-2.3",
      },
      {
        id: "Q2.7",
        clientNeed: "After a lead is qualified",
        clientAnswer:
          "Convert to Contact, assign appointment task, start patient journey.",
        status: "Confirm with client",
        coverage:
          "Proposed: after Qualified, Operations gets the appointment task. Convert later on HIS confirm or MRN.",
        task: "REQ-05",
      },
      {
        id: "Q2.8",
        clientNeed: "When to convert Lead to Patient",
        clientAnswer: "When appointment is confirmed OR MRN is generated in HIS.",
        status: "Confirm with client",
        coverage:
          "Proposed rule: convert on HIS confirm OR MRN. After convert, Visited and No-Show live on Appointment + Contact. Sign-off is REQ-05.",
        task: "REQ-05",
      },
      {
        id: "Q2.9",
        clientNeed: "Full follow-up history",
        clientAnswer: "Calls, WhatsApp, SMS, emails, appointment changes.",
        status: "Covered",
        coverage: "CRM activities + related appointments on Lead / Contact.",
        task: "T-1.6",
      },
    ],
  },
  {
    id: "q3",
    number: "3",
    title: "Current systems",
    source: "Questionnaire",
    items: [
      {
        id: "Q3.1",
        clientNeed: "Current systems",
        clientAnswer:
          "HIS C-Med, Website, Mobile App, Grandstream, WhatsApp AI, SMS, Excel leads.",
        status: "Covered",
        coverage: "Apps & Integrations page lists these systems.",
        task: "T-0.3",
      },
      {
        id: "Q3.2",
        clientNeed: "HIS name",
        clientAnswer: "C-Med.",
        status: "Covered",
        coverage: "HIS C-Med integration.",
        task: "T-2.2",
      },
      {
        id: "Q3.3",
        clientNeed: "HIS hosting",
        clientAnswer: "To be confirmed by IT.",
        status: "Open input",
        coverage: "Need IT to confirm cloud / on-premise / hybrid.",
        task: "REQ-11",
      },
      {
        id: "Q3.4",
        clientNeed: "HIS vendor support",
        clientAnswer: "Yes, IT vendor supports C-Med integration.",
        status: "Covered",
        coverage: "Workshop with C-Med vendor is in Week 0 / HIS phase.",
        task: "T-2.2",
      },
      {
        id: "Q3.5",
        clientNeed: "Patient source of truth",
        clientAnswer: "HIS C-Med.",
        status: "Covered",
        coverage: "Hard rule: HIS is source of truth.",
        task: "REQ-03",
      },
      {
        id: "Q3.6",
        clientNeed: "Appointment source of truth",
        clientAnswer: "HIS C-Med.",
        status: "Covered",
        coverage: "CRM creates request. HIS confirms.",
        task: "T-2.2",
      },
      {
        id: "Q3.7",
        clientNeed: "Systems to integrate",
        clientAnswer:
          "HIS, website/landing, mobile app, call center, WhatsApp AI, SMS, social/digital leads.",
        status: "Covered",
        coverage: "BRD approved integrations.",
        task: "T-2.1",
      },
      {
        id: "Q3.8",
        clientNeed: "Systems that must stay",
        clientAnswer: "Clinical records and diagnosis stay in HIS only.",
        status: "Covered",
        coverage: "Architecture page: HIS only list.",
        task: "REQ-03",
      },
    ],
  },
  {
    id: "q4",
    number: "4",
    title: "Lead sources and lead management",
    source: "Questionnaire",
    items: [
      {
        id: "Q4.1",
        clientNeed: "Current lead sources",
        clientAnswer:
          "Meta, Google, TikTok, Snapchat, X, LinkedIn, website, landing pages, WhatsApp, call center, mobile app.",
        status: "Covered",
        coverage:
          "Lead Source picklist includes these channels. X is a lead source and is not a LeadChain platform. Capture method is REQ-21.",
        task: "T-2.1",
      },
      {
        id: "Q4.2",
        clientNeed: "Automatic CRM capture",
        clientAnswer:
          "All digital sources. Named: Meta, Google, website, landing, WhatsApp, mobile app.",
        status: "Covered",
        coverage:
          "LeadChain captures Meta, Google Lead Forms, TikTok, Snapchat, and LinkedIn. Website, WhatsApp, and app use forms / middleware. X needs a separate capture method.",
        task: "T-2.1",
      },
      {
        id: "Q4.3",
        clientNeed: "Manual Meta Excel today",
        clientAnswer: "Yes.",
        status: "Covered",
        coverage: "LeadChain replaces Excel download.",
        task: "T-2.1",
      },
      {
        id: "Q4.4",
        clientNeed: "Stop Excel process",
        clientAnswer: "Direct API from Meta + website forms to CRM.",
        status: "Covered",
        coverage: "Lead capture runbook.",
        task: "T-2.1",
      },
      {
        id: "Q4.5",
        clientNeed: "Who assigns leads today",
        clientAnswer: "Marketing uploads Excel. Assignment is manual by branch.",
        status: "Covered",
        coverage: "Automatic assignment rules.",
        task: "T-1.5",
      },
      {
        id: "Q4.6",
        clientNeed: "Assignment today",
        clientAnswer: "Manual by branch/location.",
        status: "Covered",
        coverage: "Replace with automatic rules.",
        task: "T-1.5",
      },
      {
        id: "Q4.7",
        clientNeed: "Automatic assignment",
        clientAnswer: "Yes.",
        status: "Covered",
        coverage: "Assignment rule Branch + Service + Language.",
        task: "T-1.5",
      },
      {
        id: "Q4.8",
        clientNeed: "Assignment basis",
        clientAnswer: "Branch + Service + Language, then round-robin in branch team.",
        status: "Covered",
        coverage: "Hard rule + assignment flow.",
        task: "T-1.5",
      },
      {
        id: "Q4.9",
        clientNeed: "Duplicate check",
        clientAnswer: "Mobile + National ID + MRN.",
        status: "Covered",
        coverage: "CRM duplicate rules.",
        task: "T-1.5",
      },
      {
        id: "Q4.10",
        clientNeed: "Campaign / source tracking",
        clientAnswer: "UTM, Campaign ID, Adset, Source.",
        status: "Covered",
        coverage: "Lead UTM and campaign fields.",
        task: "T-1.3",
      },
    ],
  },
  {
    id: "q5",
    number: "5",
    title: "Patient / customer management",
    source: "Questionnaire",
    items: [
      {
        id: "Q5.1",
        clientNeed: "Patient data in CRM",
        clientAnswer:
          "Name, mobile, email, National ID, branch, service, doctor, appointment history, visit history, segment, last interaction.",
        status: "Covered",
        coverage: "Contact fields + Appointments + Visit History.",
        task: "T-1.3",
      },
      {
        id: "Q5.2",
        clientNeed: "Non-clinical only",
        clientAnswer: "Yes. Clinical stays in HIS.",
        status: "Covered",
        coverage: "Architecture data rules.",
        task: "REQ-03",
      },
      {
        id: "Q5.3",
        clientNeed: "Show MRN",
        clientAnswer: "Yes, read-only.",
        status: "Covered",
        coverage: "MRN read-only from HIS.",
        task: "T-1.3",
      },
      {
        id: "Q5.4-9",
        clientNeed: "Show appointment, visit, service, branch, doctor, segment",
        clientAnswer: "Yes to all.",
        status: "Covered",
        coverage: "Contact layout + related lists.",
        task: "T-1.3",
      },
      {
        id: "Q5.10-12",
        clientNeed: "Inactive patients and reactivation",
        clientAnswer: "Inactive = no visit or appointment in 6 months. Auto campaigns.",
        status: "Covered",
        coverage: "Inactive flag + MA reactivation journey.",
        task: "T-5.2",
      },
      {
        id: "Q5.13",
        clientNeed: "Patient segments",
        clientAnswer: "Diabetic, Dental, Lab, Optical, VIP, Follow-up, Post-surgery.",
        status: "Confirm with client",
        coverage: "Store segments. Health marketing needs DPO / legal OK.",
        task: "REQ-09",
      },
    ],
  },
  {
    id: "q6",
    number: "6",
    title: "HIS C-Med integration",
    source: "Questionnaire",
    items: [
      {
        id: "Q6.1",
        clientNeed: "HIS API documentation",
        clientAnswer: "Yes, available from C-Med vendor.",
        status: "Open input",
        coverage: "Docs are not in the project folder yet.",
        task: "REQ-11",
      },
      {
        id: "Q6.2",
        clientNeed: "Data to sync",
        clientAnswer:
          "Patient ID, MRN, name, mobile, appointment, doctor, branch, service, status, cancel, rebook, visits.",
        status: "Covered",
        coverage: "HIS field mapping. Non-clinical only.",
        task: "T-2.2",
      },
      {
        id: "Q6.3",
        clientNeed: "Sync direction",
        clientAnswer: "Both ways. HIS → CRM patient/appointment. CRM → HIS appointment request.",
        status: "Covered",
        coverage: "HIS flow.",
        task: "T-2.2",
      },
      {
        id: "Q6.4-6",
        clientNeed: "Display HIS fields, create request, HIS push confirm",
        clientAnswer: "Yes.",
        status: "Covered",
        coverage: "Appointments module + middleware.",
        task: "T-2.2",
      },
      {
        id: "Q6.7",
        clientNeed: "Data that stays in HIS",
        clientAnswer: "Diagnosis, prescriptions, lab results, treatment notes, medical history.",
        status: "Covered",
        coverage: "Forbidden in CRM.",
        task: "REQ-03",
      },
      {
        id: "Q6.8",
        clientNeed: "Security restrictions",
        clientAnswer: "KSA healthcare privacy. Non-PHI in CRM. Encryption + roles.",
        status: "Covered",
        coverage: "Encryption, roles, audit. IT security pack still needed.",
        task: "T-0.2",
      },
    ],
  },
  {
    id: "q7",
    number: "7",
    title: "Appointment workflow",
    source: "Questionnaire",
    items: [
      {
        id: "Q7.1-2",
        clientNeed: "Where appointments are created",
        clientAnswer: "Mobile app, website, call center, WhatsApp, HIS.",
        status: "Covered",
        coverage: "All channels create or update CRM appointment request / status.",
        task: "T-2.3",
      },
      {
        id: "Q7.3",
        clientNeed: "CRM vs HIS booking",
        clientAnswer: "Request in CRM. Confirm in HIS.",
        status: "Covered",
        coverage: "Appointment request module.",
        task: "T-2.2",
      },
      {
        id: "Q7.4-7",
        clientNeed: "Statuses, cancel, no-show, rebook history",
        clientAnswer: "Booked, Confirmed, Cancelled, No-Show, Rescheduled, Completed. Track all.",
        status: "Covered",
        coverage: "Appointment statuses + history.",
        task: "T-1.3",
      },
      {
        id: "Q7.8-10",
        clientNeed: "Reminders",
        clientAnswer: "SMS + WhatsApp + call center. Email non-urgent. 24h + 2h.",
        status: "Covered",
        coverage:
          "CRM enrols Marketing Automation. MA sends 24h + 2h WhatsApp/SMS. Call-center reminder task is required when a call is needed.",
        task: "T-5.1",
      },
      {
        id: "Q7.11",
        clientNeed: "Reminders differ by branch / doctor / service / segment",
        clientAnswer: "Yes.",
        status: "Covered",
        coverage: "Templates and journey filters by branch, service, doctor, segment.",
        task: "T-5.1",
      },
    ],
  },
  {
    id: "q8",
    number: "8",
    title: "Mobile app and website",
    source: "Questionnaire",
    items: [
      {
        id: "Q8.1-2",
        clientNeed: "App and website APIs",
        clientAnswer: "Yes. Docs will be shared.",
        status: "Open input",
        coverage: "API docs not received yet.",
        task: "REQ-12",
      },
      {
        id: "Q8.3-5",
        clientNeed: "App and website data to CRM",
        clientAnswer:
          "Leads, appointment requests, abandoned bookings, UTM, abandoned forms. CRM sends confirmations, reminders, offers.",
        status: "Covered",
        coverage:
          "Middleware receives leads, appointment requests, abandoned bookings, UTM, and abandoned forms. CRM pushes confirmations, reminders, and offers back to the app.",
        task: "T-2.3",
      },
      {
        id: "Q8.6-12",
        clientNeed: "Booking flow and landing pages",
        clientAnswer:
          "Each branch landing page creates a lead. Track submissions and abandoned requests. Book / cancel / rebook syncs with HIS and CRM.",
        status: "Covered",
        coverage:
          "Booking flow: Branch + Service + Doctor → CRM Lead → middleware HIS availability → confirm/reject → reminders → cancel/rebook sync.",
        task: "T-2.3",
      },
    ],
  },
  {
    id: "q9",
    number: "9",
    title: "Call center",
    source: "Questionnaire",
    items: [
      {
        id: "Q9.1-3",
        clientNeed: "Call center system",
        clientAnswer: "Grandstream now. Evaluating AI call center. APIs exist.",
        status: "Open input",
        coverage: "Build for Grandstream. AI switch is a later Change Request if chosen.",
        task: "REQ-13",
      },
      {
        id: "Q9.4-8",
        clientNeed: "Calls in CRM",
        clientAnswer:
          "Call logs, recordings, missed call lead/task, outbound tracking, click-to-call.",
        status: "Covered",
        coverage: "PhoneBridge / CTI.",
        task: "T-2.4",
      },
      {
        id: "Q9.9-12",
        clientNeed: "Auto assign calls, dashboards, SLA, Desk link",
        clientAnswer: "Yes.",
        status: "Covered",
        coverage:
          "Branch assignment, call SLA rule and alert, CC dashboards, and Desk ticket from missed or support calls.",
        task: "T-2.4",
      },
    ],
  },
  {
    id: "q10",
    number: "10",
    title: "WhatsApp AI",
    source: "Questionnaire",
    items: [
      {
        id: "Q10.1-2",
        clientNeed: "WhatsApp provider",
        clientAnswer: "Third-party. Name to be provided. APIs exist.",
        status: "Open input",
        coverage: "Need provider name, API, and WABA access.",
        task: "REQ-14",
      },
      {
        id: "Q10.3-10",
        clientNeed: "WhatsApp use",
        clientAnswer:
          "Link to CRM, create leads, book, remind, campaign, bot-to-agent, history, templates.",
        status: "Covered",
        coverage:
          "WhatsApp creates/updates the Lead, books appointments, stores conversation history on Lead/Contact, and hands the bot to a live agent.",
        task: "T-2.5",
      },
    ],
  },
  {
    id: "q11",
    number: "11",
    title: "Live chat and chatbot",
    source: "Questionnaire",
    items: [
      {
        id: "Q11.1-12",
        clientNeed: "SalesIQ chat and bot",
        clientAnswer:
          "Website + mobile chat. FAQ, inquiry, qualify, book. Create CRM lead. Check HIS availability. Handover. AR + EN. Reports. Connect CRM, SalesIQ, WhatsApp, HIS.",
        status: "Covered",
        coverage: "SalesIQ AR/EN bots + CRM lead + HIS availability via middleware. Hallek writes scripts from client FAQs.",
        task: "T-4.1",
      },
      {
        id: "Q11.13",
        clientNeed: "Chatbot scripts",
        clientAnswer: "They have FAQs. They need chatbot scripts.",
        status: "Open input",
        coverage: "Hallek writes AR/EN scripts from client FAQs.",
        task: "REQ-15",
      },
    ],
  },
  {
    id: "q12",
    number: "12",
    title: "Campaigns and Marketing Automation",
    source: "Questionnaire",
    items: [
      {
        id: "Q12.1-10",
        clientNeed: "Campaign types",
        clientAnswer:
          "Email, SMS, WhatsApp, push, social, call center. Promo, awareness, reminders, reactivation. Branch, service, doctor based.",
        status: "Covered",
        coverage: "MA journeys, push, social schedule, and call-center campaign tasks.",
        task: "T-5.2",
      },
      {
        id: "Q12.11-12",
        clientNeed: "Campaign approval",
        clientAnswer: "Yes. Marketing Manager + Department Head.",
        status: "Covered",
        coverage: "Two-step approval. Unapproved send is blocked.",
        task: "T-5.3",
      },
      {
        id: "Q12.13-16",
        clientNeed: "Performance, ROI, segments",
        clientAnswer:
          "Track performance, ROI, leads per campaign. Segments: inactive, diabetic/chronic, post-surgery, follow-up, new leads, branch.",
        status: "Confirm with client",
        coverage:
          "ROI dashboards. Health segments need legal OK. Post-discharge surgery follow-up needs a non-clinical HIS flag; clinical discharge data stays in HIS.",
        task: "REQ-09",
      },
      {
        id: "Q12.17-22",
        clientNeed: "SMS, WhatsApp, push, templates, journeys",
        clientAnswer: "SMS vendor third-party. API yes. Journeys yes.",
        status: "Open input",
        coverage: "Need SMS provider name. Journeys are in MA plan.",
        task: "REQ-14",
      },
    ],
  },
  {
    id: "q13",
    number: "13",
    title: "Zoho Social",
    source: "Questionnaire",
    items: [
      {
        id: "Q13.1-7",
        clientNeed: "Social management",
        clientAnswer:
          "Schedule, approve, inbox, reports, branch pages. Networks listed include Snapchat, TikTok, YouTube, Threads, Pinterest.",
        status: "Confirm with client",
        coverage:
          "See the Social support matrix on this page. Publishing covers the listed channels. Inbox and reports do not cover every channel.",
        task: "REQ-08",
      },
      {
        id: "Q13.8",
        clientNeed: "Platform limits",
        clientAnswer: "Client noted that not every network/feature can connect.",
        status: "Confirm with client",
        coverage:
          "Inbox: Facebook, Instagram, LinkedIn, X, TikTok, YouTube, GBP, Threads. Reports exclude Snapchat. Snapchat publishing is supported.",
        task: "REQ-08",
      },
    ],
  },
  {
    id: "q14",
    number: "14",
    title: "Zoho Desk",
    source: "Questionnaire",
    items: [
      {
        id: "Q14.1-11",
        clientNeed: "Support tickets",
        clientAnswer:
          "Appointment, billing, complaints, service info, feedback. All channels. Assign by Branch + Category + Service. SLA, escalation, CSAT, reports, CRM link.",
        status: "Covered",
        coverage: "Desk runbook + support flow.",
        task: "T-3.1",
      },
    ],
  },
  {
    id: "q15",
    number: "15",
    title: "Zoho Projects",
    source: "Questionnaire",
    items: [
      {
        id: "Q15.1-16",
        clientNeed: "Replace Asana",
        clientAnswer:
          "Marketing, IT, Operations. Approvals, creative approval, briefs, milestones, templates, notifications, statuses, dashboards, time tracking, attachments, versions.",
        status: "Covered",
        coverage: "Projects templates. Asana export still needed.",
        task: "T-7.1",
      },
    ],
  },
  {
    id: "q16",
    number: "16",
    title: "Zoho Analytics",
    source: "Questionnaire",
    items: [
      {
        id: "Q16.1-13",
        clientNeed: "Dashboards and KPIs",
        clientAnswer:
          "CEO, management, branch, marketing, conversion, call center, appointment, reactivation, ROI, social, support. KPIs: leads, conversion, CPA, ROAS, show rate, retention, answer rate.",
        status: "Covered",
        coverage: "Analytics dashboard pack.",
        task: "T-8.1",
      },
      {
        id: "Q16.14-18",
        clientNeed: "Sources, HIS, refresh, access",
        clientAnswer:
          "CRM, HIS, campaigns, call center, app, website, WhatsApp, social. HIS yes. Real-time ops, daily/weekly management. Role-based access.",
        status: "Covered",
        coverage:
          "Analytics reads CRM, Desk, MA, Social, HIS non-clinical aggregates, ad spend, and call / app / website / WhatsApp records stored in CRM.",
        task: "T-8.1",
      },
    ],
  },
  {
    id: "q17",
    number: "17",
    title: "Users, roles, and permissions",
    source: "Questionnaire",
    items: [
      {
        id: "Q17.1-4",
        clientNeed: "Users and roles",
        clientAnswer:
          "30–50 users. Admin, Branch Manager, Call Center Agent, Marketing, Operations, VP/EVP read-only.",
        status: "Open input",
        coverage:
          "Roles include Admin, Branch Manager, Call Center, Marketing, Operations, Support, Business Development, and VP/EVP read-only. Named user list is still needed.",
        task: "REQ-10",
      },
      {
        id: "Q17.5-8",
        clientNeed: "Data visibility",
        clientAnswer:
          "Branch users see own branch. Managers see all branches. Agents see assigned leads only. Marketing sees campaign segments only.",
        status: "Covered",
        coverage: "Sharing rules and Marketing role.",
        task: "T-1.1",
      },
      {
        id: "Q17.9-10",
        clientNeed: "Approvals and audit",
        clientAnswer: "Yes.",
        status: "Covered",
        coverage:
          "Approval hierarchy: campaign Marketing Manager + Department Head; social creator → approver; export needs approval. Audit Log is on.",
        task: "T-0.2",
      },
    ],
  },
  {
    id: "q18",
    number: "18",
    title: "Branches and locations",
    source: "Questionnaire",
    items: [
      {
        id: "Q18.1",
        clientNeed: "Branch list",
        clientAnswer:
          "Jeddah, Riyadh, Dammam, Taif, Makkah, Hail, Khamis Mushait, Madina — 28 locations.",
        status: "Open input",
        coverage: "Cities are known. Named 28-branch list is still needed.",
        task: "REQ-10",
      },
      {
        id: "Q18.2-6",
        clientNeed: "Branch segmentation",
        clientAnswer:
          "Leads, appointments, patients, campaigns, dashboards, users, permissions, reminders differ by branch.",
        status: "Covered",
        coverage: "Branches module + sharing + branch reports.",
        task: "T-1.2",
      },
    ],
  },
  {
    id: "q19",
    number: "19",
    title: "Data migration",
    source: "Questionnaire",
    items: [
      {
        id: "Q19.1-6",
        clientNeed: "Existing data",
        clientAnswer:
          "Excel leads, non-clinical HIS patients, campaign lists, social/contact data, support history. CSV/Excel.",
        status: "Open input",
        coverage: "Hallek templates. Client files not received.",
        task: "T-9.1",
      },
      {
        id: "Q19.7",
        clientNeed: "Record counts",
        clientAnswer: "To be confirmed after data audit.",
        status: "Open input",
        coverage: "Need counts before migration week.",
        task: "T-9.1",
      },
      {
        id: "Q19.8-9",
        clientNeed: "Cleaning and duplicate removal",
        clientAnswer: "Yes.",
        status: "Out of scope unless CR",
        coverage:
          "Duplicate check on import is in scope. Full cleaning is client-owned unless CR.",
        task: "REQ-07",
      },
      {
        id: "Q19.10",
        clientNeed: "Import fields",
        clientAnswer:
          "Name, Mobile, Email, National ID, Branch, Service interest, Source, Last visit date.",
        status: "Covered",
        coverage: "Migration mapping uses these fields.",
        task: "T-9.2",
      },
    ],
  },
  {
    id: "q20",
    number: "20",
    title: "Automation and notifications",
    source: "Questionnaire",
    items: [
      {
        id: "Q20.1-10",
        clientNeed: "Notifications",
        clientAnswer:
          "New lead, delayed follow-up, booking, cancel, no-show. User, manager, patient, marketing, agent, high-priority, escalation. Email/SMS/WhatsApp templates. Cliq.",
        status: "Covered",
        coverage:
          "CRM workflows, reminder templates, and supervisor alerts. Cliq only if added to the BRD (REQ-18).",
        task: "T-1.6",
      },
    ],
  },
  {
    id: "q21",
    number: "21",
    title: "Reports and KPIs",
    source: "Questionnaire",
    items: [
      {
        id: "Q21.1-11",
        clientNeed: "Reports",
        clientAnswer:
          "Automate lead source, conversion, agent performance. Daily leads/appointments. Weekly conversion/campaigns. Monthly ROI/branch/retention. Per branch, campaign, agent, doctor/service, source, lost reason.",
        status: "Covered",
        coverage: "CRM reports + Analytics dashboards.",
        task: "T-8.1",
      },
    ],
  },
  {
    id: "q22",
    number: "22",
    title: "Compliance and data security",
    source: "Questionnaire",
    items: [
      {
        id: "Q22.1-7",
        clientNeed: "Privacy and controls",
        clientAnswer:
          "KSA healthcare privacy. Non-clinical in CRM. Clinical in HIS. Roles, encryption/masking, audit, export approval.",
        status: "Covered",
        coverage: "Security workshop + field encryption + export restriction.",
        task: "T-0.2",
      },
      {
        id: "Q22.8",
        clientNeed: "IT security requirements",
        clientAnswer: "To be shared.",
        status: "Open input",
        coverage: "Need the IT security pack.",
        task: "REQ-16",
      },
    ],
  },
  {
    id: "q23",
    number: "23",
    title: "Implementation, UAT, and training",
    source: "Questionnaire",
    items: [
      {
        id: "Q23.1-2",
        clientNeed: "Timeline and go-live",
        clientAnswer: "2–4 weeks. Go-live end of June or mid-July 2026.",
        status: "Confirm with client",
        coverage: "Use BRD ~19 week phased plan. Old go-live dates have passed.",
        task: "REQ-06",
      },
      {
        id: "Q23.3-6",
        clientNeed: "Owners and approvers",
        clientAnswer:
          "Owner: Digital Director. Technical: IT Manager. BRD: AVP/EVP. UAT: AVP/EVP + Department Heads.",
        status: "Covered",
        coverage:
          "Named owners: Digital Director, IT Manager, AVP/EVP BRD approver, UAT AVP/EVP + Department Heads. Teams to train: Marketing, Call Center, Operations, Support.",
        task: "REQ-02",
      },
      {
        id: "Q23.7-12",
        clientNeed: "Training and support",
        clientAnswer:
          "Marketing, Call Center, Operations, Support. Admin + end users. Recorded. AR + EN. Post-go-live support.",
        status: "Covered",
        coverage: "BRD: one session per app, 1–2 hours, 90-day in-scope support.",
        task: "T-10.1",
      },
    ],
  },
  {
    id: "brd",
    number: "BRD",
    title: "BRD scope, payments, and close",
    source: "BRD",
    items: [
      {
        id: "BRD-01",
        clientNeed: "Apps in scope",
        clientAnswer:
          "CRM, Marketing Automation, Desk, SalesIQ, Social, Projects, Analytics.",
        status: "Covered",
        coverage: "BRD apps only. Desk CSAT covers ticket surveys. Cliq needs a BRD add.",
        task: "T-0.1",
      },
      {
        id: "BRD-02",
        clientNeed: "Approved integrations",
        clientAnswer:
          "HIS C-Med, website, landing pages, mobile app, Grandstream, WhatsApp AI, SMS, social/digital leads.",
        status: "Covered",
        coverage: "Integrations table.",
        task: "T-2.1",
      },
      {
        id: "BRD-03",
        clientNeed: "Out of scope",
        clientAnswer:
          "Extra modules, extra integrations, custom work, data cleansing, sister entities, verbal extras.",
        status: "Covered",
        coverage: "Listed on this Requirements page.",
        task: "REQ-07",
      },
      {
        id: "BRD-04",
        clientNeed: "Payments",
        clientAnswer: "30% contract, 20% BRD approval, 50% after UAT.",
        status: "Covered",
        coverage: "Payments page.",
        task: "REQ-01",
      },
      {
        id: "BRD-05",
        clientNeed: "Phased timeline",
        clientAnswer: "CRM 4w, Integration 2w, Desk 2w, SalesIQ 2w, MA 2w, Social 1w, Projects 1w, Analytics 1w, Migration 2w, Training/UAT 1w, Go-live 1w.",
        status: "Covered",
        coverage: "Roadmap page.",
        task: "REQ-06",
      },
      {
        id: "BRD-06",
        clientNeed: "UAT and handover",
        clientAnswer: "14 calendar days UAT. Closure certificate. 90-day in-scope support.",
        status: "Covered",
        coverage: "Implement go-live section. BRD contract controls are on Roadmap.",
        task: "T-10.2",
      },
      {
        id: "BRD-07",
        clientNeed: "Contract controls",
        clientAnswer:
          "Change Request, 5-day client reply, UAT criteria, deemed acceptance, training record, Riyadh visits, password duties, 90-day support, Closure Certificate.",
        status: "Covered",
        coverage: "Listed on the Roadmap page.",
        task: "REQ-06",
      },
    ],
  },
];

export function requirementCounts() {
  const items = requirementSections.flatMap((s) => s.items);
  return {
    total: items.length,
    covered: items.filter((i) => i.status === "Covered").length,
    confirm: items.filter((i) => i.status === "Confirm with client").length,
    open: items.filter((i) => i.status === "Open input").length,
    out: items.filter((i) => i.status === "Out of scope unless CR").length,
  };
}
