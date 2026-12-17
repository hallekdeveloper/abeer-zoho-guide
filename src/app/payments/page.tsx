import Link from "next/link";
import { PageHeader } from "@/components/SiteChrome";
import { paymentNote, payments } from "@/data/content";

export default function PaymentsPage() {
  return (
    <>
      <PageHeader
        title="Payments & commercial gates"
        description="BRD installment schedule. Full-scale Zoho build starts only after Payments 1+2 (50%)."
      />

      <section className="section">
        <div className="wrap space-y-8">
          <p className="max-w-3xl text-[var(--muted)]">{paymentNote}</p>

          <div className="grid gap-4 md:grid-cols-3">
            {payments.map((p, i) => (
              <div key={p.name} className="card">
                <div className="chip">Payment {i + 1}</div>
                <div className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[var(--teal)]">
                  {p.pct}
                </div>
                <h3 className="mt-3 text-lg leading-snug">{p.name}</h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{p.due}</p>
              </div>
            ))}
          </div>

          <div className="card space-y-3">
            <h3 className="text-lg">Build unlock sequence</h3>
            <ol className="list-decimal space-y-2 pl-5 text-sm text-[var(--muted)]">
              <li>PO issued + Payment 1 (30%) received → project mobilization</li>
              <li>BRD signed → Payment 2 (20%) due</li>
              <li>Payment 2 received → unlock Phase 1 full Zoho configuration</li>
              <li>UAT Readiness Notice → Payment 3 (50%) due within 14 calendar days</li>
              <li>Payment delay &gt;14 days → Hallek may suspend services / restrict access</li>
            </ol>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/implement" className="btn btn-teal">
              Open Week 0 runbook
            </Link>
            <Link href="/roadmap" className="btn border border-[var(--border)] bg-white">
              View roadmap
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
