import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { SiteFooter, SiteNav } from '../components/SiteChrome'

type ElementRecord = {
  id: string
  slug: string
  title: string
  track: 'software' | 'firmware' | 'hardware'
  difficulty: 'starter' | 'standard' | 'advanced'
  summary: string
  shipChecklist: string[]
}

type SubmissionRecord = {
  id: string
  elementSlug: string
  contributor: string
  repositoryUrl: string
  trackingHours: number
  notes?: string
  status: 'pending' | 'validated' | 'rejected'
  ciRunUrl?: string
  runnerSummary?: string
  runnerUpdatedAt?: string
  createdAt: string
  updatedAt: string
}

type ContributionRecord = {
  id: string
  elementSlug: string
  elementTitle: string
  contributor: string
  repositoryUrl: string
  publishedAt: string
  source: 'baseline' | 'submission'
}

type HealthResponse = {
  status: string
  service: string
  now: string
}

type SubmitFormState = {
  contributor: string
  elementSlug: string
  repositoryUrl: string
  trackingHours: string
  notes: string
}

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(text || `Request failed (${response.status})`)
  }

  return (await response.json()) as T
}

export default function BackendDemoPage() {
  const [health, setHealth] = useState<HealthResponse | null>(null)
  const [elements, setElements] = useState<ElementRecord[]>([])
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([])
  const [contributions, setContributions] = useState<ContributionRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [dispatchPreview, setDispatchPreview] = useState<string | null>(null)

  const [form, setForm] = useState<SubmitFormState>({
    contributor: 'Demo Contributor',
    elementSlug: 'fetch-stage-if-controller',
    repositoryUrl: 'https://github.com/demo/fetch-stage',
    trackingHours: '6',
    notes: 'Initial pass from local harness',
  })

  const elementBySlug = useMemo(() => {
    return new Map(elements.map((element) => [element.slug, element]))
  }, [elements])

  async function loadAll() {
    setError(null)
    setLoading(true)

    try {
      const [healthResponse, elementsResponse, submissionsResponse, contributionsResponse] = await Promise.all([
        fetchJson<HealthResponse>('/api/health'),
        fetchJson<ElementRecord[]>('/api/elements'),
        fetchJson<SubmissionRecord[]>('/api/submissions'),
        fetchJson<ContributionRecord[]>('/api/contributions'),
      ])

      setHealth(healthResponse)
      setElements(elementsResponse)
      setSubmissions(submissionsResponse)
      setContributions(contributionsResponse)
    } catch (loadError) {
      const message = loadError instanceof Error ? loadError.message : 'Failed to load demo data'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadAll()
  }, [])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError(null)

    try {
      await fetchJson<SubmissionRecord>('/api/submissions', {
        method: 'POST',
        body: JSON.stringify({
          contributor: form.contributor,
          elementSlug: form.elementSlug,
          repositoryUrl: form.repositoryUrl,
          trackingHours: Number(form.trackingHours),
          notes: form.notes,
        }),
      })

      await loadAll()
    } catch (submitError) {
      const message = submitError instanceof Error ? submitError.message : 'Failed to submit demo payload'
      setError(message)
    } finally {
      setBusy(false)
    }
  }

  async function simulateRunnerSuccess(id: string) {
    setBusy(true)
    setError(null)

    try {
      await fetchJson<SubmissionRecord>(`/api/submissions/${id}/runner-result`, {
        method: 'POST',
        body: JSON.stringify({
          status: 'validated',
          summary: 'Simulated submission-runner success from UI demo',
          ciRunUrl: 'https://github.com/example/element/actions/runs/demo',
        }),
      })

      await loadAll()
    } catch (updateError) {
      const message = updateError instanceof Error ? updateError.message : 'Failed to update submission status'
      setError(message)
    } finally {
      setBusy(false)
    }
  }

  async function loadDispatchPayload(id: string) {
    try {
      const payload = await fetchJson('/api/submissions/' + id + '/dispatch-payload')
      setDispatchPreview(JSON.stringify(payload, null, 2))
    } catch (dispatchError) {
      const message = dispatchError instanceof Error ? dispatchError.message : 'Failed to load dispatch payload'
      setError(message)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <SiteNav active="demo" />

      <main className="mx-auto w-full max-w-7xl flex-grow p-8 md:p-12">
        <header className="mb-10 border-l-8 border-primary-container pl-6">
          <p className="font-label text-xs tracking-widest uppercase">Full Feature Demo</p>
          <h1 className="font-headline text-4xl font-black tracking-tighter uppercase md:text-6xl">
            NestJS Backend + Submission Runner
          </h1>
          <p className="mt-3 max-w-3xl text-base md:text-lg">
            This page exercises health, elements board, submission queue, runner callback handling, and contribution
            publishing. It also previews the repository dispatch payload used by the sample workflow.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <article className="heavy-border bg-surface-container-lowest p-5">
            <p className="font-label text-xs tracking-widest uppercase">Health</p>
            <p className="mt-2 text-sm">{health ? `${health.status} (${health.service})` : 'Loading...'}</p>
          </article>
          <article className="heavy-border bg-surface-container-lowest p-5">
            <p className="font-label text-xs tracking-widest uppercase">Elements</p>
            <p className="mt-2 text-sm">{elements.length} available</p>
          </article>
          <article className="heavy-border bg-surface-container-lowest p-5">
            <p className="font-label text-xs tracking-widest uppercase">Contributions</p>
            <p className="mt-2 text-sm">{contributions.length} published</p>
          </article>
        </section>

        {error ? (
          <section className="mt-6 border-4 border-primary-container bg-surface-container-highest p-4 text-sm">
            {error}
          </section>
        ) : null}

        <section className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <article className="heavy-border bg-surface-container-lowest p-6">
            <h2 className="font-headline text-2xl font-black uppercase">Submit Demo Contribution</h2>
            <form className="mt-5 space-y-4" onSubmit={onSubmit}>
              <label className="block">
                <span className="font-label text-xs tracking-widest uppercase">Contributor</span>
                <input
                  className="mt-2 w-full border-4 border-black bg-surface px-3 py-2"
                  onChange={(event) => setForm((prev) => ({ ...prev, contributor: event.target.value }))}
                  value={form.contributor}
                />
              </label>

              <label className="block">
                <span className="font-label text-xs tracking-widest uppercase">Element</span>
                <select
                  className="mt-2 w-full border-4 border-black bg-surface px-3 py-2"
                  onChange={(event) => setForm((prev) => ({ ...prev, elementSlug: event.target.value }))}
                  value={form.elementSlug}
                >
                  {elements.map((element) => (
                    <option key={element.id} value={element.slug}>
                      {element.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="font-label text-xs tracking-widest uppercase">Repository URL</span>
                <input
                  className="mt-2 w-full border-4 border-black bg-surface px-3 py-2"
                  onChange={(event) => setForm((prev) => ({ ...prev, repositoryUrl: event.target.value }))}
                  value={form.repositoryUrl}
                />
              </label>

              <label className="block">
                <span className="font-label text-xs tracking-widest uppercase">Tracked Hours</span>
                <input
                  className="mt-2 w-full border-4 border-black bg-surface px-3 py-2"
                  onChange={(event) => setForm((prev) => ({ ...prev, trackingHours: event.target.value }))}
                  type="number"
                  value={form.trackingHours}
                />
              </label>

              <label className="block">
                <span className="font-label text-xs tracking-widest uppercase">Notes</span>
                <textarea
                  className="mt-2 w-full border-4 border-black bg-surface px-3 py-2"
                  onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
                  rows={3}
                  value={form.notes}
                />
              </label>

              <button
                className="w-full border-4 border-black bg-primary-container px-4 py-3 font-headline font-bold text-white uppercase hover:bg-black"
                disabled={busy}
                type="submit"
              >
                {busy ? 'Submitting...' : 'Submit To Queue'}
              </button>
            </form>
          </article>

          <article className="heavy-border bg-surface-container-lowest p-6">
            <h2 className="font-headline text-2xl font-black uppercase">Current Queue</h2>
            {loading ? <p className="mt-4 text-sm">Loading queue...</p> : null}
            {!loading && submissions.length === 0 ? <p className="mt-4 text-sm">No submissions yet.</p> : null}

            <div className="mt-5 space-y-4">
              {submissions.map((submission) => {
                const element = elementBySlug.get(submission.elementSlug)

                return (
                  <div key={submission.id} className="border-4 border-black bg-surface p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-headline text-lg font-black uppercase">
                          {element?.title ?? submission.elementSlug}
                        </p>
                        <p className="font-label text-xs tracking-widest uppercase">{submission.contributor}</p>
                      </div>
                      <span className="font-label border-2 border-black px-2 py-1 text-[10px] uppercase">
                        {submission.status}
                      </span>
                    </div>

                    <p className="mt-2 text-xs">{submission.repositoryUrl}</p>
                    {submission.ciRunUrl ? <p className="mt-1 text-xs">{submission.ciRunUrl}</p> : null}

                    {submission.status !== 'validated' ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          className="border-4 border-black bg-secondary-container px-3 py-2 font-label text-xs tracking-widest text-white uppercase hover:bg-black"
                          disabled={busy}
                          onClick={() => void simulateRunnerSuccess(submission.id)}
                          type="button"
                        >
                          Simulate Runner Success
                        </button>
                        <button
                          className="border-4 border-black bg-surface-container-high px-3 py-2 font-label text-xs tracking-widest uppercase hover:bg-primary-container hover:text-white"
                          onClick={() => void loadDispatchPayload(submission.id)}
                          type="button"
                        >
                          View Dispatch Payload
                        </button>
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </article>
        </section>

        {dispatchPreview ? (
          <section className="mt-8 heavy-border bg-surface-container-lowest p-6">
            <h2 className="font-headline text-2xl font-black uppercase">Dispatch Payload Preview</h2>
            <pre className="mt-4 overflow-x-auto border-4 border-black bg-surface p-4 text-xs">{dispatchPreview}</pre>
          </section>
        ) : null}

        <section className="mt-8 heavy-border bg-surface-container-lowest p-6">
          <h2 className="font-headline text-2xl font-black uppercase">Published Contributions</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {contributions.map((contribution) => (
              <article key={contribution.id} className="border-4 border-black bg-surface p-4">
                <p className="font-headline text-lg font-black uppercase">{contribution.elementTitle}</p>
                <p className="font-label text-xs tracking-widest uppercase">{contribution.contributor}</p>
                <p className="mt-2 text-xs">{contribution.repositoryUrl}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
