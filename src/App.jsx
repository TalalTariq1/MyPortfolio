import { Routes, Route } from 'react-router-dom'
import { ErrorBoundary } from 'react-error-boundary'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-red-900 text-white p-8">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold mb-4">Something went wrong:</h2>
        <pre className="bg-black/50 p-4 rounded overflow-auto text-sm whitespace-pre-wrap font-mono">
          {error.message}
          {'\n\n'}
          {error.stack}
        </pre>
        <button onClick={resetErrorBoundary} className="mt-4 px-4 py-2 bg-white text-red-900 rounded font-bold">
          Try again
        </button>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
      </Routes>
    </ErrorBoundary>
  )
}
