import { SiteFooter, SiteNav } from '../components/SiteChrome'

export default function ContributionPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <SiteNav active="contribution" />

      <main className="mx-auto grid w-full max-w-7xl flex-grow grid-cols-1 items-start gap-8 p-8 md:grid-cols-12">
        <header className="mb-4 border-b-4 border-black pb-4 md:col-span-12">
          <p className="font-label mb-2 text-xs tracking-widest uppercase">Public Contribution Page</p>
          <h1 className="font-headline text-5xl leading-none font-black tracking-tighter uppercase md:text-7xl">
            Contribution Accepted
          </h1>
        </header>

        <section className="space-y-8 md:col-span-7">
          <article className="relative overflow-hidden border-4 border-black bg-surface-container-highest p-8">
            <div className="absolute top-0 right-0 flex h-20 w-20 items-center justify-center border-b-4 border-l-4 border-black bg-tertiary-container text-black">
              <span className="material-symbols-outlined text-3xl [font-variation-settings:'FILL'_1]">verified</span>
            </div>

            <h2 className="font-headline mb-6 text-3xl font-black uppercase">Submitted Element</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="border-t-4 border-black pt-3">
                <p className="font-label text-xs tracking-widest uppercase">Element</p>
                <p className="text-2xl font-bold uppercase">Fetch Stage (IF)</p>
              </div>
              <div className="border-t-4 border-black pt-3">
                <p className="font-label text-xs tracking-widest uppercase">Track</p>
                <p className="text-2xl font-bold uppercase">Hardware</p>
              </div>
              <div className="border-t-4 border-black pt-3">
                <p className="font-label text-xs tracking-widest uppercase">Difficulty</p>
                <p className="text-2xl font-bold uppercase">Standard</p>
              </div>
              <div className="border-t-4 border-black pt-3">
                <p className="font-label text-xs tracking-widest uppercase">Validation</p>
                <p className="text-2xl font-bold uppercase">Passed CI checks</p>
              </div>
            </div>
          </article>

          <article className="border-4 border-black bg-black p-8 text-white">
            <h3 className="font-headline mb-4 text-2xl font-black uppercase">How The System Uses It</h3>
            <p className="mb-4 text-base leading-snug">
              This module drives instruction fetch for the shared core pipeline. The dependency graph shown here links
              directly to the source and CI artifacts for this element.
            </p>
            <p className="font-label text-xs tracking-widest uppercase opacity-80">
              Dependency view is generated from repository metadata and build outputs.
            </p>
          </article>
        </section>

        <aside className="space-y-6 md:col-span-5">
          <section className="border-4 border-black bg-tertiary-container p-6 text-black">
            <h4 className="font-headline mb-4 text-2xl font-black uppercase">Artifacts</h4>
            <div className="space-y-4">
              <a className="group block border-4 border-black bg-surface-container-lowest p-4 text-on-surface transition-none hover:bg-primary-container hover:text-white" href="#">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-label text-xs tracking-widest uppercase">Source</p>
                    <p className="text-lg font-bold uppercase">Repository</p>
                  </div>
                  <span className="material-symbols-outlined text-3xl">terminal</span>
                </div>
              </a>

              <a className="group block border-4 border-black bg-surface-container-lowest p-4 text-on-surface transition-none hover:bg-secondary-container hover:text-white" href="#">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-label text-xs tracking-widest uppercase">Validation</p>
                    <p className="text-lg font-bold uppercase">CI Results</p>
                  </div>
                  <span className="material-symbols-outlined text-3xl">rule</span>
                </div>
              </a>

              <a className="group block border-4 border-black bg-surface-container-lowest p-4 text-on-surface transition-none hover:bg-black hover:text-white" href="#">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-label text-xs tracking-widest uppercase">Dependency</p>
                    <p className="text-lg font-bold uppercase">System Graph</p>
                  </div>
                  <span className="material-symbols-outlined text-3xl">account_tree</span>
                </div>
              </a>
            </div>
          </section>

          <section className="border-4 border-black bg-surface-container-lowest p-6">
            <h4 className="font-headline mb-3 text-xl font-black uppercase">Validation Metadata</h4>
            <p className="text-sm leading-snug">
              Build run IDs, timestamps, and check logs are pulled from CI for each accepted submission.
            </p>
          </section>

          <button className="w-full border-4 border-black bg-black py-5 font-headline text-lg font-bold tracking-widest text-white uppercase transition-none hover:bg-primary-container">
            Export Contribution Summary
          </button>
        </aside>
      </main>

      <SiteFooter />
    </div>
  )
}
