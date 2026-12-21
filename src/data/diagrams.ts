export const diagrams = {
  systemArchitecture: `flowchart TB
  subgraph CH["Lead and engagement channels"]
    ADS[Meta / Google / TikTok / Snapchat / LinkedIn]
    XSRC[X — capture method TBD]
    WEB[Website / Landing pages]
    APP[Mobile App]
    WA[WhatsApp AI]
    CC[Call Center]
  end

  subgraph ZOHO["Zoho CRM Plus — BRD apps"]
    CRM[Zoho CRM]
    MA[Marketing Automation]
    DESK[Zoho Desk]
    SIQ[SalesIQ]
    SOC[Zoho Social]
    PRJ[Zoho Projects]
    ANA[Zoho Analytics]
  end

  MW[Middleware — owner TBD]
  HIS[(HIS C-Med — source of truth)]
  SMS[SMS Provider]
  ADSEND[Ad spend file]

  ADS -->|LeadChain| CRM
  XSRC -->|Not LeadChain| CRM
  WEB -->|Webform / webhook| CRM
  APP <-->|API via middleware| MW
  MW <--> CRM
  WA <-->|API / webhook| CRM
  CC <-->|CTI / CDR| CRM
  CC -->|Support call| DESK
  SIQ -->|Create Lead| CRM
  SIQ -->|Complaint| DESK
  SIQ -.->|Availability via middleware| MW
  SOC -->|Social leads / inbox escalate| CRM
  SOC --> ANA
  PRJ -->|Creative ready| SOC
  CRM <-->|Request / status / MRN| MW
  MW <--> HIS
  CRM -->|Enrol journey| MA
  MA -->|Campaign_ID / result| CRM
  MA --> WA
  MA --> SMS
  CRM --> DESK
  DESK -->|Ticket link| CRM
  CRM --> ANA
  MA --> ANA
  DESK --> ANA
  SOC --> ANA
  HIS -->|Non-clinical aggregates| ANA
  ADSEND --> ANA
`,

  leadJourney: `flowchart TD
  A[1. Lead generated<br/>Ads / Web / App / WA / Call] --> B[2. Create Lead in Zoho CRM<br/>UTM + Branch + Service + Language]
  B --> C[3. Auto-assign<br/>Branch + Service + Language]
  C --> D[4. Call within 5 minutes]
  D --> N{Answered?}
  N -->|No| R[Retry call<br/>then Lost: No answer]
  N -->|Yes| E[5. Stage = Contacted]
  E --> Q{6. Qualified?}
  Q -->|No| F[Mark Lost + Lost Reason]
  Q -->|Yes| G[7. Operations creates Appointment REQUEST]
  G --> H[8. Middleware pushes request to HIS C-Med]
  H --> I{9. HIS confirms slot?}
  I -->|No| J[Status = Rejected<br/>new request or Cancelled + reason]
  J --> G
  I -->|Yes| K[10. Status = Confirmed<br/>Convert Lead to Contact]
  K --> L[11. MA reminders T-24h and T-2h<br/>WA + SMS + call task if needed]
  L --> M{12. Patient visits?}
  M -->|No-Show| NS[No-Show journey on Contact]
  M -->|Yes| O[13. Visit date/status from HIS<br/>MRN read-only]
  O --> P[14. Post-visit follow-up in MA]
  NS --> G
`,

  assignment: `flowchart TD
  L[New Lead created] --> R{Branch + Service + Language present?}
  R -->|No| Q[Unassigned Queue<br/>Supervisor alert]
  Q --> S[Supervisor assigns manually]
  S --> T[Restart 5-minute SLA]
  R -->|Yes| H{Inside branch working hours?}
  H -->|No| W[Hold to next working slot<br/>still tracked]
  H -->|Yes| RR[Round-robin in branch call-center group]
  W --> RR
  RR --> A[Assigned Agent]
  A --> T
  T --> E{Contacted within 5 minutes?}
  E -->|No| X[Escalate to Branch Manager<br/>tag SLA Breach]
  X --> S
  E -->|Yes| Y[Stage = Contacted]
`,

  hisSync: `sequenceDiagram
  participant U as Patient or Agent
  participant CRM as Zoho CRM
  participant MW as Middleware
  participant HIS as HIS C-Med

  U->>CRM: Request appointment
  CRM->>CRM: Create Appointment Request
  CRM->>MW: Send non-clinical payload
  MW->>HIS: Create appointment request
  HIS-->>MW: Confirmed or Rejected + HIS Appt ID
  MW-->>CRM: Update status + HIS Appt ID
  Note over HIS: Clinical data never leaves HIS
  HIS->>MW: Push or poll MRN / visit date / cancel / no-show
  MW->>CRM: Upsert Contact MRN + visit date/status
  CRM->>U: Confirmation + reminders WA/SMS/Push
`,

  reactivation: `flowchart TD
  P[Patient Contact in CRM] --> I{Visit or appointment in last 6 months?}
  I -->|Yes| A[Keep Active]
  I -->|No| B[Set Inactive flag]
  B --> AP{Campaign approved?<br/>Marketing Manager + Department Head}
  AP -->|No| HOLD[Do not send]
  AP -->|Yes| C{Consent / not opted out?}
  C -->|No| STOP[Stop marketing]
  C -->|Yes| D[Day 0 WhatsApp]
  D --> BK{Booked already?}
  BK -->|Yes| EXIT[Exit journey]
  BK -->|No| E[Day 2 SMS]
  E --> BK2{Booked already?}
  BK2 -->|Yes| EXIT
  BK2 -->|No| F[Day 5 Email]
  F --> G[Day 7 Call Center task]
  G --> H{Rebooked?}
  H -->|Yes| J[Appointment flow to HIS]
  H -->|No| K[Pause journey]
`,

  reminder: `flowchart TD
  A[HIS Confirmed synced to CRM] --> B[CRM enrols MA reminder journey]
  B --> C{Consent for WA / SMS?}
  C -->|No| Z[Do not send<br/>create call task only]
  C -->|Yes| D{Slot more than 24h away?}
  D -->|Yes| E[T-24h WhatsApp + SMS]
  D -->|No| F[Skip T-24h]
  E --> G{Slot more than 2h away?}
  F --> G
  G -->|Yes| H[T-2h WhatsApp + SMS]
  G -->|No| I[Immediate reminder or call task]
  H --> J[Log activity]
  I --> J
  Z --> J
  A --> X{Cancelled or rescheduled?}
  X -->|Yes| Y[Cancel pending reminders<br/>schedule new ones if rescheduled]
  J --> K{Visited / No-Show / Cancelled}
  K -->|Visited| L[Visit date/status + post-visit journey]
  K -->|No-Show| M[No-Show rebook journey]
  K -->|Cancelled| N[Capture reason + rebook task]
`,

  ticketFlow: `flowchart TD
  A[Inquiry arrives<br/>Email / Chat / WA / Call / Web / Social] --> B[Desk ticket created]
  B --> C{Requester already a CRM Contact?}
  C -->|No| D[Create or link Contact]
  C -->|Yes| E[Link CRM Contact]
  D --> F[Set Branch + Category + Service]
  E --> F
  F --> G[Auto-assign by Branch + Category + Service]
  G --> H[Agent works ticket]
  H --> SLA[SLA timer runs in parallel<br/>warn before breach]
  SLA -->|Breach| I[Escalate Branch Manager then AVP]
  I --> H
  H --> J[Resolve and Close]
  J --> K[Desk CSAT on close]
`,

  bookingFlow: `flowchart TD
  A[Patient selects Branch + Service + Doctor] --> B[Website / App / WhatsApp creates CRM Lead]
  B --> C[Middleware checks HIS availability]
  C --> D[CRM Appointment REQUEST]
  D --> E[HIS confirms or rejects]
  E -->|Confirmed| F[CRM updates Contact<br/>push confirmation to app / WA]
  F --> G[MA reminders]
  E -->|Rejected| H[Offer new slot]
  H --> D
  F --> I[Cancel or rebook syncs HIS to CRM]
`,
};
