import Link from "next/link";
import { PageHeader } from "@/components/SiteChrome";
import {
  brdControls,
  officialTimeline,
  paymentNote,
  payments,
  roadmap,
} from "@/data/content";

export default function RoadmapPage() {
  return (
    <>
      <PageHeader
        title="Roadmap"
        description="Official client timeline = BRD phases 0–11, about 19 weeks. Calendar dates are agreed at kickoff."
      />

      <section className="section">
        <div className="wrap space-y-8">
          <div className="card">
            <div className="chip">One timeline</div>
            <p className="mt-3 text-sm text-[var(--muted)]">{officialTimeline}</p>
          </div>

          <div className="card space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="chip">Commercial</div>
                <h3 className="mt-2 text-xl">Payment gates (BRD)</h3>
                <p className="mt-1 text-sm text-[var(--muted)]">{paymentNote}</p>
              </div>
              <Link href="/payments" className="btn btn-teal !py-2 text-sm">
                Full payments page
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {payments.map((p) => (
                <div
                  key={p.name}
                  className="rounded-lg border border-[var(--border)] bg-[var(--teal-soft)] p-3"
                >
                  <div className="text-2xl font-semibold text-[var(--teal)]">
                    {p.pct}
                  </div>
                  <div className="mt-1 text-sm font-medium">{p.name}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card overflow-x-auto !p-0">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[var(--teal-soft)] text-xs tracking-wide uppercase">
                <tr>
                  <th className="px-4 py-3">Phase</th>
                  <th className="px-4 py-3">Workstream</th>
                  <th className="px-4 py-3">Duration</th>
                  <th className="px-4 py-3">Focus</th>
                </tr>
              </thead>
              <tbody>
                {roadmap.map((r) => (
                  <tr key={r.phase} className="border-t border-[var(--border)]">
                    <td className="px-4 py-3 font-semibold text-[var(--teal)]">
                      {r.phase}
                    </td>
                    <td className="px-4 py-3 font-medium">{r.name}</td>
                    <td className="px-4 py-3">{r.weeks}</td>
                    <td className="px-4 py-3 text-[var(--muted)]">{r.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card">
            <h2 className="text-2xl">BRD contract controls</h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
              {brdControls.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/requirements" className="btn btn-teal">
              Open questions
            </Link>
            <Link href="/implement" className="btn border border-[var(--border)] bg-white">
              Open runbook
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
