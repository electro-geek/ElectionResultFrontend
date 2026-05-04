import ElectionMonitor from './components/ElectionMonitor';
import { BarChart3 } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-blue-500/30">
      {/* Decorative Background Elements for Premium Look */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-600/10 blur-[120px] pointer-events-none" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 relative z-10">

        {/* Header */}
        <header className="mb-12 glass-panel rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 ring-1 ring-white/5 transition-all hover:bg-slate-800/40">
          <div className="flex items-center gap-5">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-3.5 rounded-xl shadow-lg shadow-blue-500/20 ring-1 ring-white/10">
              <BarChart3 className="text-white w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-1.5 font-mono">
                Election Analytics
              </h1>
              <p className="text-slate-400 text-sm font-medium tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-slate-200">Real-time Data Intelligence & Perspectives</p>
            </div>
          </div>
          <div className="flex gap-2 text-xs font-mono">
            <span className="bg-black/40 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700/50 shadow-inner">SYS_OPT: <span className="text-emerald-400 font-semibold">ONLINE</span></span>
            <span className="bg-black/40 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700/50 shadow-inner">WS_CONN: <span className="text-blue-400 font-semibold">SECURE</span></span>
          </div>
        </header>

        {/* Dashboard Grid for States */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ElectionMonitor stateId="assam" title="Assam Assembly" />
          <ElectionMonitor stateId="west-bengal" title="West Bengal Assembly" />
          <ElectionMonitor stateId="kerala" title="Kerala Assembly" />
          <ElectionMonitor stateId="tamil-nadu" title="Tamil Nadu Assembly" />
        </div>

      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-slate-500 text-sm border-t border-white/5 relative z-10 bg-black/20">
        <p className="font-medium">Designed with Premium Glassmorphism UI</p>
        <p className="mt-1 text-slate-600">Built securely for ECI Live Analytics using WebSockets.</p>
      </footer>
    </div>
  );
}

export default App;
