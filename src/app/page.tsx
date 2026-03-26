export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0A0A0A] text-white overflow-hidden">
      {/* Ambient background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/8 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        {/* Logo */}
        <div className="mb-12">
          <h2 className="text-lg font-semibold tracking-widest text-[#A1A1AA] uppercase">
            Full Commit AI
          </h2>
        </div>

        {/* Hero */}
        <h1 className="text-5xl md:text-7xl font-bold text-center leading-tight mb-6">
          <span className="bg-gradient-to-r from-white via-indigo-200 to-blue-300 bg-clip-text text-transparent">
            From Idea to Impact
          </span>
        </h1>

        <p className="text-lg md:text-xl text-[#A1A1AA] text-center max-w-2xl mb-10 leading-relaxed">
          AI-powered product development for first-time founders.
          We help entrepreneurs take ideas and turn them into real-world products.
        </p>

        {/* Coming Soon Badge */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-indigo-500/30 bg-indigo-500/5 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-sm font-medium text-indigo-300 tracking-wide">
              Coming Soon — Launching 2026
            </span>
          </div>
        </div>

        {/* Email Signup */}
        <div className="w-full max-w-md mb-16">
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="Enter your email for updates"
              className="flex-1 px-4 py-3 rounded-lg bg-[#1A1A1A] border border-[#3A3A3A] text-white placeholder-[#71717A] text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
            />
            <button className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors shrink-0">
              Notify Me
            </button>
          </div>
          <p className="text-xs text-[#71717A] text-center mt-3">
            Be the first to know when we launch. No spam, ever.
          </p>
        </div>

        {/* What We Do */}
        <div className="text-center max-w-xl mb-20">
          <p className="text-sm text-[#71717A] leading-relaxed">
            Full Commit AI partners with founders to build production-ready products
            from scratch — because every great company starts with someone willing to
            fully commit.
          </p>
        </div>

        {/* Footer */}
        <footer className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-2">
          <a
            href="mailto:hello@fullcommit.ai"
            className="text-sm text-[#71717A] hover:text-indigo-400 transition-colors"
          >
            hello@fullcommit.ai
          </a>
          <p className="text-xs text-[#3A3A3A]">
            © 2026 Full Commit AI
          </p>
        </footer>
      </div>
    </main>
  );
}
