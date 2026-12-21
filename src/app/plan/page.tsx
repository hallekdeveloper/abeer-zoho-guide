import Link from "next/link";
import { PageHeader } from "@/components/SiteChrome";
import { planIntro, planPhases, planTaskCount } from "@/data/plan";

export default function PlanPage() {
  const total = planTaskCount();

  return (
    <>
      <PageHeader
        title="Implementation plan and tasks"
        description="Client-ready plan. Confirm requirements first, then create tasks from these IDs."
      />

      <section className="section">
        <div className="wrap space-y-8">
          <div className="card space-y-3">
            <div className="chip">{total} tasks</div>
            <h2 className="text-2xl">{planIntro.title}</h2>
            <p className="text-[var(--muted)]">{planIntro.use}</p>
            <p className="text-sm font-medium">{planIntro.first}</p>
          </div>

          <div className="card">
            <h2 className="text-xl">How to use this with the client</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[var(--muted)]">
              <li>Open Requirements and walk every Confirm / Open / CR item.</li>
              <li>Collect the missing client inputs.</li>
              <li>Sign REQ-17: requirements confirmed.</li>
              <li>Create one project task per ID below. Keep the same ID.</li>
              <li>Start Phase 0 only after commercial gates and REQ close.</li>
            </ol>
          </div>

          {planPhases.map((phase) => (
            <article key={phase.id} id={phase.id} className="card overflow-x-auto">
              <div className="chip">{phase.when}</div>
              <h2 className="mt-2 text-2xl">{phase.name}</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">{phase.goal}</p>
              <table className="mt-4 w-full min-w-[820px] text-left text-sm">
                <thead className="bg-[var(--brand-soft)] text-xs tracking-wide uppercase">
                  <tr>
                    <th className="px-3 py-2">Task ID</th>
                    <th className="px-3 py-2">Task</th>
                    <th className="px-3 py-2">Owner</th>
                    <th className="px-3 py-2">Source</th>
                    <th className="px-3 py-2">Done when</th>
                  </tr>
                </thead>
                <tbody>
                  {phase.tasks.map((task) => (
                    <tr key={task.id} className="border-t border-[var(--border)] align-top">
                      <td className="px-3 py-2 font-semibold">{task.id}</td>
                      <td className="px-3 py-2">{task.title}</td>
                      <td className="px-3 py-2">{task.owner}</td>
                      <td className="px-3 py-2 text-[var(--muted)]">{task.source}</td>
                      <td className="px-3 py-2">{task.output}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </article>
          ))}

          <div className="flex flex-wrap gap-3">
            <Link href="/requirements" className="btn btn-teal">
              Back to requirements
            </Link>
            <Link href="/checklist" className="btn border border-[var(--border)] bg-white">
              Build checklist
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
