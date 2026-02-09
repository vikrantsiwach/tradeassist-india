export default function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-24 sm:py-32 px-4"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-emerald-400 leading-tight">
          Professional Trading Assistant for Indian Markets
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">
          Expert guidance, real-time alerts, and proven strategies for consistent profits in NSE &
          BSE trading
        </p>

        {/* Key Benefits */}
        <div className="flex flex-wrap justify-center gap-4 mb-10 text-sm sm:text-base">
          <span className="bg-emerald-500/20 text-emerald-300 px-4 py-2 rounded-full border border-emerald-500/30">
            ✓ SEBI Registered
          </span>
          <span className="bg-emerald-500/20 text-emerald-300 px-4 py-2 rounded-full border border-emerald-500/30">
            ✓ 80%+ Accuracy
          </span>
          <span className="bg-emerald-500/20 text-emerald-300 px-4 py-2 rounded-full border border-emerald-500/30">
            ✓ 500+ Active Clients
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold py-4 px-8 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-emerald-500/50"
          >
            Start Trading Smarter
          </a>
          <a
            href="#services"
            className="border-2 border-emerald-500 hover:bg-emerald-500 hover:text-slate-900 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300"
          >
            Explore Services
          </a>
        </div>
      </div>
    </section>
  );
}
