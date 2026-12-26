import { Component } from 'react'

// Shows a way out instead of a blank screen if something unexpected fails.
export class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="grid min-h-dvh place-content-center gap-3 p-6 text-center">
        <h1 className="text-2xl font-extrabold">Something went wrong</h1>
        <p className="text-muted">Your saved data has not been deleted. Reload to try again.</p>
        <button type="button" onClick={() => window.location.reload()} className="font-semibold text-accent">Reload</button>
      </main>
    )
  }
}
