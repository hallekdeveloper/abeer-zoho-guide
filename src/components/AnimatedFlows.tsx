"use client";

import { AnimatedDataFlow } from "@/components/AnimatedDataFlow";

export function AssignmentAnimatedFlow() {
  const nodes = [
    { id: "new", label: "New Lead created", x: 260, y: 20, kind: "start" as const, w: 200 },
    { id: "fields", label: "Branch + Service + Language?", x: 240, y: 110, kind: "decision" as const, w: 240, h: 78 },
    { id: "hours", label: "Inside working hours?", x: 250, y: 230, kind: "decision" as const, w: 220, h: 78 },
    { id: "hold", label: "Hold to next slot", detail: "Still tracked", x: 20, y: 230, kind: "queue" as const, w: 170, h: 58 },
    { id: "rr", label: "Round-robin assign", detail: "Available agent in branch group", x: 240, y: 350, kind: "process" as const, w: 240, h: 58 },
    { id: "agent", label: "Assigned Agent", x: 270, y: 440, kind: "success" as const, w: 180 },
    { id: "task", label: "Task: First call", detail: "Due = Created + 5 min", x: 250, y: 530, kind: "success" as const, w: 220, h: 58 },
    { id: "sla", label: "Contacted in 5 min?", x: 255, y: 630, kind: "decision" as const, w: 210, h: 78 },
    { id: "ok", label: "Stage = Contacted", x: 270, y: 750, kind: "success" as const, w: 180 },
    { id: "esc", label: "Escalate + SLA Breach", detail: "Supervisor reassigns", x: 500, y: 640, kind: "queue" as const, w: 190, h: 58 },
    { id: "queue", label: "Unassigned Queue", detail: "Supervisor alert", x: 20, y: 110, kind: "queue" as const, w: 180, h: 58 },
    { id: "manual", label: "Supervisor assigns", detail: "Restart 5-min SLA", x: 20, y: 200, kind: "process" as const, w: 180, h: 58 },
  ];

  const edges = [
    { from: "new", to: "fields", delay: 0, duration: 2.2 },
    { from: "fields", to: "hours", label: "Yes", delay: 0.4, duration: 2.2 },
    { from: "fields", to: "queue", label: "No", tone: "fail" as const, bend: "left" as const, delay: 0.6, duration: 2.6 },
    { from: "queue", to: "manual", delay: 1.0, duration: 1.8 },
    { from: "manual", to: "agent", label: "Assigned", delay: 1.4, duration: 2.4 },
    { from: "hours", to: "hold", label: "No", tone: "fail" as const, bend: "left" as const, delay: 0.8, duration: 2.2 },
    { from: "hold", to: "rr", delay: 1.2, duration: 2.2 },
    { from: "hours", to: "rr", label: "Yes", delay: 1.0, duration: 2 },
    { from: "rr", to: "agent", delay: 1.4, duration: 1.8 },
    { from: "agent", to: "task", delay: 1.8, duration: 1.8 },
    { from: "task", to: "sla", delay: 2.2, duration: 1.8 },
    { from: "sla", to: "ok", label: "Yes", delay: 2.6, duration: 1.8 },
    { from: "sla", to: "esc", label: "No", tone: "fail" as const, delay: 2.8, duration: 2 },
    { from: "esc", to: "manual", label: "Reassign", tone: "fail" as const, delay: 3.2, duration: 2.4 },
  ];

  return (
    <AnimatedDataFlow
      nodes={nodes}
      edges={edges}
      width={720}
      height={820}
      caption="Successful assign stays blue. Missing fields or after-hours leads go to the queue or next working slot. SLA miss escalates and restarts after reassignment."
    />
  );
}

export function LeadJourneyAnimatedFlow() {
  const nodes = [
    { id: "ch", label: "1. Lead in", detail: "Ads / Web / App / WA / Call", x: 40, y: 20, kind: "start" as const, w: 170, h: 58 },
    { id: "crm", label: "2. Zoho CRM Lead", detail: "UTM + Branch + Service", x: 270, y: 20, kind: "system" as const, w: 180, h: 58 },
    { id: "asg", label: "3. Auto-assign", detail: "Branch · Service · Lang", x: 510, y: 20, kind: "process" as const, w: 170, h: 58 },
    { id: "call", label: "4. Call ≤ 5 min", detail: "Call center", x: 510, y: 110, kind: "process" as const, w: 170, h: 58 },
    { id: "ans", label: "Answered?", x: 520, y: 200, kind: "decision" as const, w: 150, h: 70 },
    { id: "retry", label: "Retry, then Lost", detail: "Lost: No answer", x: 280, y: 200, kind: "queue" as const, w: 160, h: 58 },
    { id: "contact", label: "5. Contacted", x: 520, y: 300, kind: "process" as const, w: 150 },
    { id: "qual", label: "Qualified?", x: 520, y: 390, kind: "decision" as const, w: 150, h: 70 },
    { id: "lost", label: "Lost + Reason", x: 300, y: 390, kind: "queue" as const, w: 150 },
    { id: "req", label: "6. Appt REQUEST", detail: "Operations in CRM", x: 500, y: 490, kind: "process" as const, w: 180, h: 58 },
    { id: "his", label: "7. HIS via middleware", detail: "Confirm or reject", x: 500, y: 580, kind: "system" as const, w: 180, h: 58 },
    { id: "ok", label: "Confirmed?", x: 515, y: 670, kind: "decision" as const, w: 150, h: 70 },
    { id: "rej", label: "Rejected", detail: "New slot or cancel", x: 280, y: 670, kind: "queue" as const, w: 160, h: 58 },
    { id: "conv", label: "8. Convert", detail: "HIS confirm or MRN", x: 280, y: 770, kind: "success" as const, w: 170, h: 58 },
    { id: "rem", label: "9. MA reminders", detail: "T-24h · T-2h · call", x: 40, y: 770, kind: "success" as const, w: 180, h: 58 },
    { id: "visit", label: "Patient visits?", x: 50, y: 860, kind: "decision" as const, w: 160, h: 70 },
    { id: "ns", label: "No-Show journey", detail: "On Contact", x: 280, y: 870, kind: "queue" as const, w: 160, h: 58 },
    { id: "pat", label: "Visit + MA follow-up", detail: "Visit date / status", x: 500, y: 870, kind: "success" as const, w: 180, h: 58 },
  ];

  const edges = [
    { from: "ch", to: "crm", delay: 0, duration: 2 },
    { from: "crm", to: "asg", delay: 0.3, duration: 2 },
    { from: "asg", to: "call", delay: 0.6, duration: 1.6 },
    { from: "call", to: "ans", delay: 0.9, duration: 1.6 },
    { from: "ans", to: "retry", label: "No", tone: "fail" as const, delay: 1.2, duration: 2.2 },
    { from: "retry", to: "call", label: "Retry", delay: 1.5, duration: 2 },
    { from: "ans", to: "contact", label: "Yes", delay: 1.3, duration: 1.6 },
    { from: "contact", to: "qual", delay: 1.6, duration: 1.6 },
    { from: "qual", to: "lost", label: "No", tone: "fail" as const, delay: 1.9, duration: 2.2 },
    { from: "qual", to: "req", label: "Yes", delay: 2.0, duration: 1.8 },
    { from: "req", to: "his", delay: 2.3, duration: 1.8 },
    { from: "his", to: "ok", tone: "sync" as const, delay: 2.6, duration: 1.6 },
    { from: "ok", to: "rej", label: "No", tone: "fail" as const, delay: 2.9, duration: 2 },
    { from: "rej", to: "req", label: "Retry", delay: 3.2, duration: 2 },
    { from: "ok", to: "conv", label: "Yes", delay: 3.0, duration: 2 },
    { from: "conv", to: "rem", delay: 3.3, duration: 2 },
    { from: "rem", to: "visit", delay: 3.6, duration: 1.8 },
    { from: "visit", to: "ns", label: "No", tone: "fail" as const, delay: 3.9, duration: 2 },
    { from: "ns", to: "req", label: "Rebook", delay: 4.2, duration: 2.2 },
    { from: "visit", to: "pat", label: "Yes", delay: 4.0, duration: 2.2 },
  ];

  return (
    <AnimatedDataFlow
      nodes={nodes}
      edges={edges}
      width={720}
      height={960}
      caption="Packet travels channel → CRM → call → HIS. No-answer and HIS reject loop back. Convert on HIS confirm or MRN, then reminders, visit, or no-show live on the Contact."
    />
  );
}

export function HisSyncAnimatedFlow() {
  const nodes = [
    { id: "u", label: "Patient / Agent", x: 40, y: 40, kind: "start" as const, w: 150 },
    { id: "crm", label: "Zoho CRM", detail: "Appt request", x: 240, y: 40, kind: "system" as const, w: 150, h: 58 },
    { id: "mw", label: "Middleware", detail: "Auth · retry · map", x: 440, y: 40, kind: "process" as const, w: 150, h: 58 },
    { id: "his", label: "HIS C-Med", detail: "Source of truth", x: 640, y: 40, kind: "system" as const, w: 150, h: 58 },
    { id: "back", label: "Middleware return", detail: "Push or poll", x: 440, y: 180, kind: "success" as const, w: 150, h: 58 },
    { id: "crm2", label: "CRM updated", detail: "Status · MRN · visit", x: 240, y: 180, kind: "success" as const, w: 160, h: 58 },
    { id: "msg", label: "WA / SMS / Push", detail: "Confirm + remind", x: 40, y: 180, kind: "success" as const, w: 150, h: 58 },
  ];

  const edges = [
    { from: "u", to: "crm", delay: 0, duration: 1.8 },
    { from: "crm", to: "mw", delay: 0.4, duration: 1.8 },
    { from: "mw", to: "his", delay: 0.8, duration: 1.8 },
    { from: "his", to: "back", label: "Confirm / Reject / MRN", tone: "sync" as const, delay: 1.2, duration: 2.2 },
    { from: "back", to: "crm2", delay: 1.6, duration: 1.8 },
    { from: "crm2", to: "msg", delay: 2.0, duration: 1.8 },
    { from: "msg", to: "u", tone: "ok" as const, bend: "left" as const, delay: 2.4, duration: 2.4 },
  ];

  return (
    <AnimatedDataFlow
      nodes={nodes}
      edges={edges}
      width={820}
      height={280}
      caption="Request flows CRM → middleware → HIS. The return packet comes back through middleware, then CRM, then the patient message."
    />
  );
}

export function ReminderAnimatedFlow() {
  const nodes = [
    { id: "c", label: "Appt Confirmed", detail: "From HIS → CRM", x: 280, y: 20, kind: "system" as const, w: 170, h: 58 },
    { id: "consent", label: "Consent / not opted out?", x: 260, y: 110, kind: "decision" as const, w: 220, h: 78 },
    { id: "stop", label: "No marketing send", detail: "Call task only", x: 20, y: 120, kind: "queue" as const, w: 170, h: 58 },
    { id: "s", label: "MA journey", detail: "Started by CRM", x: 290, y: 220, kind: "process" as const, w: 150 },
    { id: "soon", label: "Booked too soon?", x: 275, y: 310, kind: "decision" as const, w: 190, h: 70 },
    { id: "r24", label: "T−24h", detail: "WhatsApp + SMS", x: 40, y: 410, kind: "success" as const, w: 150, h: 58 },
    { id: "r2", label: "T−2h", detail: "WhatsApp + SMS", x: 280, y: 410, kind: "success" as const, w: 150, h: 58 },
    { id: "call", label: "Call task", detail: "If required / short notice", x: 500, y: 410, kind: "process" as const, w: 180, h: 58 },
    { id: "cancel", label: "Cancelled or moved?", x: 260, y: 510, kind: "decision" as const, w: 210, h: 70 },
    { id: "drop", label: "Cancel pending", detail: "Reschedule if moved", x: 20, y: 520, kind: "queue" as const, w: 180, h: 58 },
    { id: "out", label: "Visit / No-Show / Cancel", x: 250, y: 620, kind: "process" as const, w: 230, h: 58 },
    { id: "log", label: "Activity logged", detail: "On Contact", x: 290, y: 710, kind: "success" as const, w: 150, h: 58 },
  ];

  const edges = [
    { from: "c", to: "consent", delay: 0, duration: 1.8 },
    { from: "consent", to: "stop", label: "No", tone: "fail" as const, delay: 0.4, duration: 2.2 },
    { from: "consent", to: "s", label: "Yes", delay: 0.5, duration: 1.8 },
    { from: "s", to: "soon", delay: 0.9, duration: 1.6 },
    { from: "soon", to: "r24", label: "No", delay: 1.2, duration: 2.2 },
    { from: "soon", to: "call", label: "Yes", delay: 1.3, duration: 2.2 },
    { from: "s", to: "r2", delay: 1.4, duration: 2.2 },
    { from: "r24", to: "cancel", delay: 1.8, duration: 2 },
    { from: "r2", to: "cancel", delay: 2.0, duration: 1.8 },
    { from: "call", to: "cancel", delay: 2.1, duration: 2 },
    { from: "stop", to: "log", delay: 2.4, duration: 2.2 },
    { from: "cancel", to: "drop", label: "Yes", tone: "fail" as const, delay: 2.3, duration: 2 },
    { from: "cancel", to: "out", label: "No", delay: 2.5, duration: 1.8 },
    { from: "drop", to: "log", delay: 2.8, duration: 2 },
    { from: "out", to: "log", delay: 2.8, duration: 1.8 },
  ];

  return (
    <AnimatedDataFlow
      nodes={nodes}
      edges={edges}
      width={720}
      height={800}
      caption="CRM enrols Marketing Automation. Consent, short-notice, cancel, and visit / no-show outcomes match the static reminder flow."
    />
  );
}
