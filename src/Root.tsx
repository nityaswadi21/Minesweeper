import { useState } from 'react'
import App from './App'
import { CopilotApp } from './CopilotApp'

export type AppPage = 'race' | 'copilot'

export function Root() {
  const [page, setPage] = useState<AppPage>('race')

  if (page === 'copilot') {
    return <CopilotApp onBack={() => setPage('race')} />
  }
  return <App onCopilot={() => setPage('copilot')} />
}
