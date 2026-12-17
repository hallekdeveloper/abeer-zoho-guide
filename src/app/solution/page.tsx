import Link from "next/link";
import { PageHeader } from "@/components/SiteChrome";
import {
  crmPlusIntro,
  crmPlusPillars,
  e2eFlowSteps,
  externalSystems,
  microByApp,
  releaseMap,
} from "@/data/crmPlus";

export default function SolutionPage() {
  return (
    <>
      <PageHeader
        title="Complete Zoho CRM Plus solution"
        description="Al Abeer runs on Zoho CRM Plus only for engagement. Every app, every external system, every micro-step — in one place."
      />

      <section className="section">
        <div className="wrap space-y-10">
          <div className="card space-y-3">
            <div className="chip">Platform</div>
            <h2 className="text-2xl">{crmPlusIntro.platform}</h2>
            <p className="text-[var(--muted)]">{crmPlusIntro.meaning}</p>
            <div>
              <h3 className="text-sm font-semibold tracking-wide uppercase text-[var(--teal)]">
                Enable these CRM Plus apps
              </h3>
              <ul className="mt-2 grid gap-1 sm:grid-cols-2 text-sm">
                {crmPlusIntro.enableApps.map((a) => (
                  <li key={a}>• {a}</li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-2xl">CRM Plus pillars</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {crmPlusPillars.map((p) => (
                <article key={p.pillar} className="card">
                  <div className="chip">{p.pillar}</div>
                  <h3 className="mt-2 text-lg">{p.apps.join(" · ")}</h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{p.job}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-2xl">End-to-end flow</h2>
            <ol className="card space-y-3 list-decimal pl-6 text-sm">
              {e2eFlowSteps.map((s) => (
                <li key={s} className="text-[var(--ink)] pl-1">
                  {s}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="mb-4 text-2xl">Outside CRM Plus (integrate only)</h2>
            <div className="card overflow-x-auto !p-0">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead className="bg-[var(--teal-soft)] text-xs tracking-wide uppercase">
                  <tr>
                    <th className="px-4 py-3">System</th>
                    <th className="px-4 py-3">What it is</th>
                    <th className="px-4 py-3">Link to CRM Plus</th>
                  </tr>
                </thead>
                <tbody>
                  {externalSystems.map((row) => (
                    <tr key={row.name} className="border-t border-[var(--border)]">
                      <td className="px-4 py-3 font-medium">{row.name}</td>
                      <td className="px-4 py-3 text-[var(--muted)]">{row.what}</td>
                      <td className="px-4 py-3">{row.zohoLink}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-2xl">Release map (Nesma R1–R4)</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {releaseMap.map((r) => (
                <article key={r.release} className="card">
                  <h3 className="text-lg">{r.release}</h3>
                  <p className="mt-2 text-sm">
                    <span className="font-semibold text-[var(--teal)]">CRM Plus: </span>
                    {r.crmPlus}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    <span className="font-semibold text-[var(--ink)]">External: </span>
                    {r.external}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-2 text-2xl">Micro-details by CRM Plus app</h2>
            <p className="lead mb-6">
              Configure in this order. Full field API names live on Zoho Build.
            </p>
            <div className="space-y-4">
              {microByApp.map((block) => (
                <article key={block.app} className="card">
                  <div className="text-xs font-semibold tracking-wide text-[var(--teal)] uppercase">
                    {block.suite}
                  </div>
                  <h3 className="mt-1 text-xl">{block.app}</h3>
                  <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-[var(--muted)]">
                    {block.micro.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/build" className="btn btn-teal">
              Zoho Build (fields & workflows)
            </Link>
            <Link href="/implement" className="btn border border-[var(--border)] bg-white">
              Micro-step runbook
            </Link>
            <Link href="/flows" className="btn border border-[var(--border)] bg-white">
              Animated flows
            </Link>
            <Link href="/checklist" className="btn border border-[var(--border)] bg-white">
              Checklist
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
