import ContributionPage from './pages/ContributionPage'
import BackendDemoPage from './pages/BackendDemoPage'
import ElementBoardPage from './pages/ElementBoardPage'
import ElementDetailPage from './pages/ElementDetailPage'
import LandingPage from './pages/LandingPage'

function normalizedPathname(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

function App() {
  const pathname = normalizedPathname(window.location.pathname)

  if (pathname === '/board') {
    return <ElementBoardPage />
  }

  if (pathname === '/contribution') {
    return <ContributionPage />
  }

  if (pathname === '/detail') {
    return <ElementDetailPage />
  }

  if (pathname === '/demo') {
    return <BackendDemoPage />
  }

  return <LandingPage />
}

export default App
