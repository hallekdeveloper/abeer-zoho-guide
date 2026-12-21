import Link from "next/link";
import { PageHeader } from "@/components/SiteChrome";
import { brdTextIssues, socialSupportMatrix } from "@/data/content";
import {
  clientInputsNeeded,
  openConfirmations,
  outOfScope,
  requirementCounts,
  requirementRules,
  requirementSections,
  requirementSources,
  type ReqStatus,
} from "@/data/requirements";

function statusClass(status: ReqStatus) {
  if (status === "Covered") return "bg-[var(--brand-soft)] text-[var(--brand-dark)]";
  if (status === "Confirm with client") return "bg-amber-50 text-amber-800";
  if (status === "Open input") return "bg-slate-100 text-slate-700";
  return "bg-red-50 text-red-800";
}

export default function RequirementsPage() {
  const counts = requirementCounts();

  return (
    <>
      <PageHeader
        title="Requirements coverage"
        description="Client questionnaire + Hallek BRD, mapped line by line. Use this page with Al Abeer before any Zoho build."
      />

      <section className="section">
        <div className="wrap space-y-10">
          <div className="grid gap-4 md:grid-cols-2">
            {requirementSources.map((s) => (
              <article key={s.name} className="card">
                <div className="chip">{s.owner}</div>
                <h2 className="mt-3 text-xl">{s.name}</h2>
                <p className="mt-2 text-sm text-[var(--muted)]">{s.use}</p>
              </article>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { label: "Items checked", value: counts.total },
              { label: "Covered", value: counts.covered },
              { label: "Confirm", value: counts.confirm },
              { label: "Open input", value: counts.open },
              { label: "CR / out of scope", value: counts.out },
            ].map((c) => (
              <div key={c.label} className="card">
                <div className="text-3xl font-semibold text-[var(--brand)]">{c.value}</div>
                <div className="mt-1 text-sm text-[var(--muted)]">{c.label}</div>
              </div>
            ))}
          </div>

          <div className="card">
            <h2 className="text-2xl">Rules for this review</h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
              {requirementRules.map((r) => (
                <li key={r}>• {r}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2 className="text-2xl">Zoho Social support matrix (Q13.8)</h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
              {socialSupportMatrix.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2 className="text-2xl">Issues in the BRD text</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              These stay as open notes. The BRD is not rewritten until Hallek and the client correct it.
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
              {brdTextIssues.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-2xl">Must confirm with the client first</h2>
            <div className="space-y-3">
              {openConfirmations.map((item) => (
                <article key={item.id} className="card">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="chip">{item.id}</span>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusClass(item.status)}`}>
                      {item.status}
                    </span>
                    <span className="text-xs text-[var(--muted)]">Task {item.task}</span>
                  </div>
                  <h3 className="mt-2 text-lg">{item.clientNeed}</h3>
                  <p className="mt-2 text-sm">
                    <strong>Client said: </strong>
                    {item.clientAnswer}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{item.coverage}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <article className="card">
              <h2 className="text-xl">Open questions and dependencies</h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                {clientInputsNeeded.map((x) => (
                  <li key={x}>• {x}</li>
                ))}
              </ul>
            </article>
            <article className="card">
              <h2 className="text-xl">Out of scope unless Change Request</h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                {outOfScope.map((x) => (
                  <li key={x}>• {x}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className="space-y-8">
            <h2 className="text-2xl">Full questionnaire + BRD map</h2>
            {requirementSections.map((section) => (
              <article key={section.id} id={section.id} className="card overflow-x-auto">
                <div className="chip">
                  {section.source} · {section.number}
                </div>
                <h3 className="mt-2 text-xl">{section.title}</h3>
                <table className="mt-4 w-full min-w-[860px] text-left text-sm">
                  <thead className="bg-[var(--brand-soft)] text-xs tracking-wide uppercase">
                    <tr>
                      <th className="px-3 py-2">ID</th>
                      <th className="px-3 py-2">Client need</th>
                      <th className="px-3 py-2">Client / BRD answer</th>
                      <th className="px-3 py-2">Status</th>
                      <th className="px-3 py-2">How we cover it</th>
                      <th className="px-3 py-2">Task</th>
                    </tr>
                  </thead>
                  <tbody>
                    {section.items.map((item) => (
                      <tr key={item.id} className="border-t border-[var(--border)] align-top">
                        <td className="px-3 py-2 font-semibold">{item.id}</td>
                        <td className="px-3 py-2">{item.clientNeed}</td>
                        <td className="px-3 py-2 text-[var(--muted)]">{item.clientAnswer}</td>
                        <td className="px-3 py-2">
                          <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${statusClass(item.status)}`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-3 py-2">{item.coverage}</td>
                        <td className="px-3 py-2 font-medium">{item.task}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/plan" className="btn btn-teal">
              Open plan and task list
            </Link>
            <Link href="/roadmap" className="btn border border-[var(--border)] bg-white">
              BRD roadmap
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
