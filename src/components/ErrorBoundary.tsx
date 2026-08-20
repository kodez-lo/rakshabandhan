import React from 'react';
export class ErrorBoundary extends React.Component<React.PropsWithChildren, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: Error) { console.error('RakhiVerse runtime error:', error); }
  render() { if (!this.state.hasError) return this.props.children; return <main className="min-h-screen bg-[#0A0508] text-[#FFF7E6] flex items-center justify-center p-6 text-center"><div className="max-w-md space-y-5"><div className="text-5xl">🪢</div><h1 className="font-serif-luxury text-3xl font-bold gold-gradient-text">The Rakhi experience paused</h1><p className="text-sm text-[#FFF7E6]/70">Something unexpected happened. Reload the experience to continue.</p><button onClick={() => window.location.reload()} className="px-6 py-3 rounded-full bg-[#D4AF37] text-[#0A0508] font-bold">Reload Experience</button></div></main>; }
}
