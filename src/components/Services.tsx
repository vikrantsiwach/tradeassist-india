import type { Service } from '@/types';

const services: Service[] = [
  {
    icon: '📊',
    title: 'Live Trading Calls',
    description:
      'Real-time buy/sell signals with precise entry, exit, and stop-loss points for intraday and swing trades in NSE & BSE',
  },
  {
    icon: '📈',
    title: 'Market Analysis',
    description:
      'Comprehensive daily technical and fundamental analysis of Nifty 50, Bank Nifty, and high-potential stocks',
  },
  {
    icon: '🎓',
    title: 'Trading Education',
    description:
      'Master proven strategies, risk management, position sizing, and trading psychology for sustainable success',
  },
  {
    icon: '💼',
    title: 'Portfolio Review',
    description:
      'Personalized portfolio analysis, rebalancing recommendations, and optimization based on your risk appetite',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Comprehensive Trading Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to succeed in Indian stock markets
          </p>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <article
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
