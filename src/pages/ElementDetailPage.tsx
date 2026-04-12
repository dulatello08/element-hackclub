import { SiteFooter, SiteNav } from '../components/SiteChrome'

export default function ElementDetailPage() {
  return (
    <>
      <SiteNav active="docs" />

      <header className="border-b-4 border-black bg-surface p-8 text-on-surface md:px-16">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="font-label mb-2 text-xs tracking-widest text-secondary uppercase">Element Spec</p>
            <h1 className="font-headline text-5xl leading-none font-black tracking-tighter uppercase md:text-7xl">
              Fetch Stage
            </h1>
          </div>
          <div className="flex flex-col items-start gap-2 md:col-span-4 md:items-end">
            <div className="border-heavy bg-tertiary-container px-4 py-1 font-label text-xs tracking-widest text-black uppercase">
              Track: Hardware
            </div>
            <div className="border-heavy bg-surface-container-highest px-4 py-1 font-label text-xs tracking-widest uppercase">
              Difficulty: Standard
            </div>
          </div>
        </div>
      </header>

      <nav className="sticky top-0 z-10 overflow-x-auto border-b-4 border-black bg-surface-container-low text-on-surface">
        <div className="flex">
          <a className="border-r-heavy bg-secondary-container px-8 py-4 font-label font-semibold tracking-tight text-on-secondary uppercase" href="/detail">
            Docs
          </a>
          <a className="border-r-heavy px-8 py-4 font-label font-semibold tracking-tight uppercase hover:bg-primary-container hover:text-on-primary" href="#">
            Test Harness
          </a>
          <a className="border-r-heavy px-8 py-4 font-label font-semibold tracking-tight uppercase hover:bg-primary-container hover:text-on-primary" href="#">
            Submit
          </a>
          <div className="flex-grow" />
        </div>
      </nav>

      <main className="bg-surface p-8 text-on-surface md:p-16">
        <div className="border-heavy grid grid-cols-1 gap-0 md:grid-cols-12">
          <aside className="border-b-4 border-black bg-surface-container-lowest p-8 md:col-span-4 md:border-r-4 md:border-b-0">
            <h2 className="font-headline mb-6 text-2xl font-black uppercase">Scope</h2>
            <p className="mb-8 text-base leading-snug">
              Implement the instruction fetch stage interface for a pipelined core. The element advances PC state,
              handles redirect requests, and drives instruction memory requests.
            </p>

            <h3 className="font-headline mb-3 text-xl font-black uppercase">Provided By Element</h3>
            <ul className="mb-8 space-y-2 text-sm leading-snug">
              <li>Repository template and local setup docs</li>
              <li>Test harness and CI pipeline</li>
              <li>Integration contract for where this module is used</li>
            </ul>

            <h3 className="font-headline mb-3 text-xl font-black uppercase">You Submit</h3>
            <ul className="space-y-2 text-sm leading-snug">
              <li>Working implementation</li>
              <li>Tests needed to validate expected behavior</li>
              <li>Public source and CI artifact links</li>
            </ul>
          </aside>

          <section className="md:col-span-8">
            <div className="border-b-4 border-black p-8">
              <h3 className="font-headline mb-4 flex items-center gap-2 text-xl font-black uppercase">
                <span className="material-symbols-outlined text-secondary">login</span>
                Inputs
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-label">
                  <thead>
                    <tr className="bg-black text-white">
                      <th className="p-3 text-xs tracking-widest uppercase">Signal</th>
                      <th className="p-3 text-xs tracking-widest uppercase">Type</th>
                      <th className="p-3 text-xs tracking-widest uppercase">Width</th>
                      <th className="p-3 text-xs tracking-widest uppercase">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black border-x-4 border-b-4 border-black bg-surface-container-lowest text-on-surface">
                    <tr>
                      <td className="p-3 font-semibold">PC_CURRENT</td>
                      <td className="p-3 uppercase">Signal</td>
                      <td className="p-3">32 bits</td>
                      <td className="p-3">Current fetch program counter</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">REDIRECT_VALID</td>
                      <td className="p-3 uppercase">Signal</td>
                      <td className="p-3">1 bit</td>
                      <td className="p-3">Branch/jump redirect request</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">REDIRECT_PC</td>
                      <td className="p-3 uppercase">Signal</td>
                      <td className="p-3">32 bits</td>
                      <td className="p-3">Redirect target address</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">IMEM_READY</td>
                      <td className="p-3 uppercase">Signal</td>
                      <td className="p-3">1 bit</td>
                      <td className="p-3">Instruction memory handshake ready</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-8">
              <h3 className="font-headline mb-4 flex items-center gap-2 text-xl font-black uppercase">
                <span className="material-symbols-outlined text-primary-container">logout</span>
                Outputs
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-label">
                  <thead>
                    <tr className="bg-black text-white">
                      <th className="p-3 text-xs tracking-widest uppercase">Signal</th>
                      <th className="p-3 text-xs tracking-widest uppercase">Type</th>
                      <th className="p-3 text-xs tracking-widest uppercase">Width</th>
                      <th className="p-3 text-xs tracking-widest uppercase">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black border-x-4 border-b-4 border-black bg-surface-container-lowest text-on-surface">
                    <tr>
                      <td className="p-3 font-semibold">IMEM_ADDR</td>
                      <td className="p-3 uppercase">Signal</td>
                      <td className="p-3">32 bits</td>
                      <td className="p-3">Instruction memory address request</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">PC_NEXT</td>
                      <td className="p-3 uppercase">Signal</td>
                      <td className="p-3">32 bits</td>
                      <td className="p-3">Next program counter value</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">FETCH_VALID</td>
                      <td className="p-3 uppercase">Signal</td>
                      <td className="p-3">1 bit</td>
                      <td className="p-3">Asserted when fetch request is valid</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>

        <section className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          <article className="border-heavy bg-surface-container-high p-6">
            <h4 className="font-headline mb-4 text-2xl font-black uppercase">Local Setup</h4>
            <ol className="list-decimal space-y-2 pl-5 text-sm leading-snug">
              <li>Clone the element repository from the board listing.</li>
              <li>Run the harness command listed in the README.</li>
              <li>Implement the module in the expected source path.</li>
              <li>Re-run tests until all required checks pass locally.</li>
            </ol>
          </article>

          <article className="border-heavy bg-surface-container-lowest p-6">
            <h4 className="font-headline mb-4 text-2xl font-black uppercase">Validation Rules</h4>
            <ul className="space-y-2 text-sm leading-snug">
              <li>Submission must pass required CI checks.</li>
              <li>Source repository must remain public.</li>
              <li>Contribution page must include reproducible artifacts.</li>
              <li>Tracked time is reviewed with shipped technical output.</li>
            </ul>
          </article>
        </section>

      </main>

      <SiteFooter />
    </>
  )
}
