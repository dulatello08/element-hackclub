import { SiteFooter, SiteNav } from '../components/SiteChrome'

const boardColumns = [
  {
    title: 'Software',
    note: 'Compilers, runtimes, protocols',
    items: [
      {
        name: 'Packet Framing Parser',
        difficulty: 'Starter',
        scope: 'Implement frame decode and validation against provided fixtures.',
      },
      {
        name: 'Telemetry Queue Worker',
        difficulty: 'Standard',
        scope: 'Implement queue flush and retry behavior for node telemetry.',
      },
    ],
  },
  {
    title: 'Firmware',
    note: 'Drivers and peripheral control',
    items: [
      {
        name: 'SPI Sensor Driver',
        difficulty: 'Starter',
        scope: 'Implement register reads/writes for a fixed sensor profile.',
      },
      {
        name: 'UART Bridge Task',
        difficulty: 'Standard',
        scope: 'Implement framing between host link and board-side transport.',
      },
    ],
  },
  {
    title: 'Hardware',
    note: 'Board-level logic and interfaces',
    items: [
      {
        name: 'Fetch Stage (IF) Controller',
        difficulty: 'Standard',
        scope: 'Implement PC update, redirect handling, and instruction memory request signaling.',
      },
      {
        name: 'Branch Target Select',
        difficulty: 'Standard',
        scope: 'Implement next-PC target selection for sequential and branch redirects.',
      },
    ],
  },
] as const

export default function ElementBoardPage() {
  return (
    <>
      <SiteNav active="board" />

      <main className="min-h-screen bg-surface p-8 text-on-surface md:p-12">
        <header className="mb-12 border-l-8 border-primary-container pl-6">
          <p className="font-label mb-2 text-xs tracking-widest uppercase">Public Element Board</p>
          <h1 className="font-headline text-5xl font-black tracking-tighter uppercase md:text-7xl">Choose One Part</h1>
          <p className="mt-4 max-w-3xl text-lg leading-snug">
            Pick an open element, ship it publicly, and get it validated. This is a real dependency board, not a
            curriculum checklist.
          </p>
        </header>

        <section className="mb-12 border-4 border-black bg-surface-container-highest p-6">
          <h2 className="font-headline mb-3 text-2xl font-black uppercase">Selection Notes</h2>
          <ul className="space-y-2 text-base leading-snug">
            <li>Choose a scope that fits your available time and confidence level.</li>
            <li>Every board item includes docs, harness guidance, and submission requirements.</li>
            <li>Reference implementations are released after the cohort closes.</li>
          </ul>
        </section>

        <section className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {boardColumns.map((column) => (
            <article key={column.title} className="heavy-border bg-surface-container-lowest">
              <header className="border-b-4 border-black bg-surface-container-low p-6">
                <h2 className="font-headline text-3xl font-black tracking-tight uppercase">{column.title}</h2>
                <p className="font-label mt-2 text-xs tracking-widest uppercase">{column.note}</p>
              </header>
              <div className="space-y-4 p-6">
                {column.items.map((item) => (
                  <div key={item.name} className="border-4 border-black bg-surface p-4">
                    <div className="mb-3 flex items-center justify-between gap-4">
                      <h3 className="font-headline text-xl font-black uppercase">{item.name}</h3>
                      <span className="font-label border-2 border-black px-2 py-1 text-[10px] tracking-widest uppercase">
                        {item.difficulty}
                      </span>
                    </div>
                    <p className="text-sm leading-snug">{item.scope}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
