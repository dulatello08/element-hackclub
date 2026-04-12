import { SiteFooter, SiteNav } from '../components/SiteChrome'

export default function LandingPage() {
  return (
    <>
      <SiteNav />

      <main className="min-h-screen bg-surface text-on-surface">
        <section className="grid grid-cols-1 border-b-4 border-black md:grid-cols-12">
          <div className="border-r-0 border-black p-8 md:col-span-8 md:border-r-4 md:p-16">
            <p className="font-label mb-6 text-xs tracking-widest text-secondary uppercase">Hack Club YSWS Program</p>
            <h1 className="font-headline mb-8 text-5xl leading-[0.9] font-black tracking-tighter uppercase md:text-8xl">
              Ship one component of a real computing system.
            </h1>
            <p className="mb-10 max-w-3xl text-lg leading-snug md:text-2xl">
              Element is for builders ages 18 and under. You implement one well-scoped part of a shared system,
              validate it in CI, and publish public artifacts for your shipped work.
            </p>
            <div className="flex flex-wrap gap-6">
              <a
                className="heavy-border bg-primary-container px-10 py-5 font-headline text-xl font-bold tracking-tight text-white uppercase transition-none hover:bg-black"
                href="/board"
              >
                Choose Element
              </a>
              <a
                className="heavy-border bg-surface-container-lowest px-10 py-5 font-headline text-xl font-bold tracking-tight uppercase transition-none hover:bg-secondary-container hover:text-white"
                href="/detail"
              >
                Read Docs
              </a>
            </div>
          </div>

          <div className="bg-tertiary-fixed p-8 md:col-span-4">
            <div className="heavy-border h-full bg-surface-container-lowest p-6">
              <h2 className="font-headline mb-6 text-3xl font-black tracking-tight uppercase">What You Ship</h2>
              <ul className="space-y-4 text-base leading-snug">
                <li className="border-l-4 border-black pl-3">One element selected from the public board</li>
                <li className="border-l-4 border-black pl-3">Source code and reproducible local test run</li>
                <li className="border-l-4 border-black pl-3">A CI-validated submission with public artifacts</li>
                <li className="border-l-4 border-black pl-3">A contribution page that shows system dependency</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-surface p-8 md:p-16">
          <div className="mb-12 border-b-4 border-black pb-4">
            <h2 className="font-headline text-4xl font-black tracking-tighter uppercase md:text-5xl">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            <article className="heavy-border bg-surface-container-lowest p-6">
              <p className="font-label mb-3 text-xs tracking-widest uppercase">01</p>
              <h3 className="font-headline mb-3 text-2xl font-black uppercase">Pick</h3>
              <p>Choose an open element from the board across software, firmware, or hardware.</p>
            </article>
            <article className="heavy-border bg-surface-container-lowest p-6">
              <p className="font-label mb-3 text-xs tracking-widest uppercase">02</p>
              <h3 className="font-headline mb-3 text-2xl font-black uppercase">Build</h3>
              <p>Use element docs and the test harness to build and verify locally.</p>
            </article>
            <article className="heavy-border bg-surface-container-lowest p-6">
              <p className="font-label mb-3 text-xs tracking-widest uppercase">03</p>
              <h3 className="font-headline mb-3 text-2xl font-black uppercase">Validate</h3>
              <p>Submit to CI/CD and review results through notifications and build logs.</p>
            </article>
            <article className="heavy-border bg-surface-container-lowest p-6">
              <p className="font-label mb-3 text-xs tracking-widest uppercase">04</p>
              <h3 className="font-headline mb-3 text-2xl font-black uppercase">Publish</h3>
              <p>Accepted work appears on a public contribution page with linked artifacts.</p>
            </article>
          </div>
        </section>

        <section className="grid grid-cols-1 border-y-4 border-black md:grid-cols-2">
          <div className="bg-black p-8 text-white md:p-16">
            <h2 className="font-headline mb-8 text-4xl leading-none font-black tracking-tighter uppercase md:text-5xl">
              Difficulty is scoped, not gated.
            </h2>
            <p className="mb-6 text-lg leading-snug">
              Elements are sized so participants can start with manageable tasks and move up when ready. Reference
              implementations are published only after the cohort closes.
            </p>
            <p className="font-label text-xs tracking-widest uppercase opacity-80">
              Advanced infrastructure is prebuilt so the focus stays on one meaningful component.
            </p>
          </div>
          <div className="bg-surface-container-lowest p-8 md:p-16">
            <div className="heavy-border bg-surface-container-low p-8">
              <h3 className="font-headline mb-6 text-3xl font-black tracking-tight uppercase">Reward and Validation</h3>
              <ul className="space-y-4 text-base leading-snug">
                <li className="border-l-4 border-primary-container pl-3">
                  Elements at or above the minimum threshold can qualify for an iCE40 FPGA board reward.
                </li>
                <li className="border-l-4 border-secondary-container pl-3">
                  Work is reviewed through shipped artifacts: source, CI results, and contribution pages.
                </li>
                <li className="border-l-4 border-tertiary-container pl-3">
                  Technical time is tracked in Hackatime and evaluated alongside submitted outputs.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
