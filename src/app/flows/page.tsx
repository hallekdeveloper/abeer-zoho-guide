"use client";

import Link from "next/link";
import { FlowBlock } from "@/components/FlowBlock";
import { PageHeader } from "@/components/SiteChrome";
import {
  AssignmentAnimatedFlow,
  HisSyncAnimatedFlow,
  LeadJourneyAnimatedFlow,
  ReminderAnimatedFlow,
} from "@/components/AnimatedFlows";
import { diagrams } from "@/data/diagrams";

const toc = [
  { id: "lead-journey", label: "1. Lead journey" },
  { id: "assignment", label: "2. Assignment + SLA" },
  { id: "his-sync", label: "3. HIS C-Med sync" },
  { id: "reminders", label: "4. Appointment reminders" },
  { id: "reactivation", label: "5. Reactivation" },
  { id: "desk", label: "6. Support tickets" },
  { id: "architecture", label: "7. System architecture" },
  { id: "channels", label: "8. Web / app / WhatsApp / calls" },
];

export default function FlowsPage() {
  return (
    <>
      <PageHeader
        title="Process flows — follow & implement"
        description="Animated packets show how data moves between systems. Toggle Static diagram anytime. Then follow the Zoho steps under each flow."
      />

      <section className="section">
        <div className="wrap">
          <div className="card mb-8 sticky top-[72px] z-20 bg-white/95 backdrop-blur">
            <div className="mb-2 text-xs font-semibold tracking-wide text-[var(--muted)] uppercase">
              Jump to flow
            </div>
            <div className="flex flex-wrap gap-2">
              {toc.map((t) => (
                <a
                  key={t.id}
                  href={`#${t.id}`}
                  className="rounded-full border border-[var(--border)] px-3 py-1.5 text-sm hover:border-[var(--brand)] hover:text-[var(--brand-dark)]"
                >
                  {t.label}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <FlowBlock
              id="lead-journey"
              title="1. Lead → Appointment → Patient"
              purpose="End-to-end patient acquisition. Watch data move channel → CRM → call center → HIS → patient."
              zohoWhere="Zoho CRM · HIS · WhatsApp · SMS"
              chart={diagrams.leadJourney}
              animated={<LeadJourneyAnimatedFlow />}
              steps={[
                "CRM Setup → Pipelines: New, Contacted, Qualified, Appointment Booked, Visited, Converted to Patient + No-Show / Lost / Cancelled / Rebooked",
                "Lead fields required: Mobile, Branch, Service, Language, UTM/Campaign, Lost Reason, Consent",
                "Blueprint: require Lost Reason on Lost; require Branch+Service before Qualified",
                "On HIS Confirmed OR MRN created → Convert Lead to Contact; visit and no-show then live on Appointment + Contact",
                "Wire LeadChain + website/app webhooks so Excel Meta download is retired",
              ]}
            />

            <FlowBlock
              id="assignment"
              title="2. Lead assignment + 5-minute SLA"
              purpose="Blue packet = successful assign. Amber packet = missing Branch/Service/Language → queue + supervisor."
              zohoWhere="CRM Assignment Rules · Tasks · supervisor alert"
              chart={diagrams.assignment}
              animated={<AssignmentAnimatedFlow />}
              steps={[
                "Create Branch groups for call center users (28 branches)",
                "Assignment Rule order: Branch → Service → Language → Round Robin",
                "Fallback: Unassigned Central Queue + supervisor alert. After-hours leads wait for the next working slot.",
                "Ad forms must carry Branch + Service + Language. Missing values go to the queue.",
                "Workflow on Lead Create: Task “First call”, Due = Now + 5 minutes",
                "Workflow: if still New after due → escalate Branch Manager + SLA Breach tag",
                "Sharing: agents see assigned leads only; managers see branch",
              ]}
            />

            <FlowBlock
              id="his-sync"
              title="3. HIS C-Med ↔ Zoho CRM"
              purpose="Request goes out to HIS. Green packet comes back with confirm / MRN."
              zohoWhere="CRM Functions · Middleware · HIS API"
              chart={diagrams.hisSync}
              animated={<HisSyncAnimatedFlow />}
              steps={[
                "Custom module: Appointments (Request ID, HIS Appt ID, Status, Branch, Service, Doctor, Slot)",
                "Statuses: Booked, Confirmed, Rejected, Cancelled, No-Show, Rescheduled, Completed",
                "CRM → HIS: appointment REQUEST only (no diagnosis/Rx/labs)",
                "HIS → CRM: MRN, status changes, visit completed dates",
                "Middleware for auth, retry, mapping, Integration Errors module. Confirm HIS push or polling. Cliq only if added to the BRD.",
                "Sandbox test: book / confirm / cancel / no-show / rebook / repeat patient",
              ]}
            />

            <FlowBlock
              id="reminders"
              title="4. Appointment reminders"
              purpose="CRM enrols Marketing Automation. Consent, short-notice, and cancel rules decide which reminder packets go out."
              zohoWhere="CRM enrols Marketing Automation · WhatsApp · SMS · call task"
              chart={diagrams.reminder}
              animated={<ReminderAnimatedFlow />}
              steps={[
                "CRM enrols Marketing Automation when Appointment Status = Confirmed",
                "Check consent / opt-out before WhatsApp or SMS",
                "MA sends T-24h and T-2h, or skips a reminder if the slot is too soon",
                "Cancel pending reminders if the appointment is cancelled or moved",
                "Add a call-center reminder task when the questionnaire requires a call",
                "On No-Show status from HIS → enroll No-Show rebook journey in MA",
              ]}
            />

            <FlowBlock
              id="reactivation"
              title="5. Inactive patient reactivation"
              purpose="Bring back patients with no visit/appointment in 6 months."
              zohoWhere="CRM formula · Marketing Automation"
              chart={diagrams.reactivation}
              steps={[
                "Contact field: Last Visit Date (from HIS sync)",
                "Formula/Inactive flag: no visit or appointment in last 180 days",
                "Nightly workflow or MA segment: Inactive = true",
                "MA journey: WA → SMS → Email → Call task (as in diagram)",
                "Segments also: Dental, Lab, Optical, VIP. Diabetic / post-surgery only after DPO/legal OK",
                "Campaign send requires Marketing Manager + Department Head approval",
              ]}
            />

            <FlowBlock
              id="desk"
              title="6. Support / complaints (Zoho Desk)"
              purpose="Patient issues tracked with SLA and linked to CRM."
              zohoWhere="Zoho Desk · CRM Contact sync"
              chart={diagrams.ticketFlow}
              steps={[
                "Departments: Appointment, Billing, Complaints, Service Info, Feedback",
                "Channels: email, web, chat, WhatsApp, call, social",
                "Assign by Branch + Category + Service",
                "SLA + escalation to Branch Manager then AVP",
                "Link ticket to CRM Contact; CSAT on close",
              ]}
            />

            <FlowBlock
              id="architecture"
              title="7. Full system architecture"
              purpose="How all channels and Zoho apps connect to HIS."
              zohoWhere="CRM Plus suite"
              chart={diagrams.systemArchitecture}
              steps={[
                "Enable BRD apps: CRM, MA, Desk, SalesIQ, Social, Projects, Analytics. Cliq only after BRD add.",
                "LeadChain for Meta, Google Lead Forms, TikTok, Snapchat, LinkedIn. X needs a separate capture method.",
                "SalesIQ AR/EN chatbot creates CRM leads and checks HIS availability via middleware",
                "Zoho Projects replaces Asana for Marketing / IT / Ops",
                "Analytics reads CRM, Desk, MA, Social, call/app/web/WhatsApp records in CRM, HIS non-clinical aggregates, and ad spend",
                "Snapchat publishing is available in Zoho Social Standard+. Snapchat leads still enter via LeadChain.",
              ]}
            />

            <FlowBlock
              id="channels"
              title="8. Website, app, WhatsApp, and call center"
              purpose="Every remaining questionnaire channel enters CRM Plus, then follows assignment and HIS rules."
              zohoWhere="LeadChain · Middleware · WhatsApp AI · Grandstream · SalesIQ"
              chart={diagrams.bookingFlow}
              steps={[
                "Patient selects Branch + Service + Doctor on website, app, or WhatsApp",
                "CRM creates the Lead, middleware checks HIS availability, HIS confirms or rejects",
                "Confirmation, reminders, cancel, and rebook sync back to CRM and the app",
                "WhatsApp booking, bot-to-agent handover, and conversation history stay linked to the Lead/Contact",
                "Grandstream click-to-call, logs, recordings, missed calls, call SLA, and Desk tickets",
                "Abandoned booking / form starts a follow-up journey",
              ]}
            />
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/implement" className="btn btn-teal">
              Open micro-step runbook
            </Link>
            <Link
              href="/checklist"
              className="btn border border-[var(--border)] bg-white"
            >
              Track with checklist
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
