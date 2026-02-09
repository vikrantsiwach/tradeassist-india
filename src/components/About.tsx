import type { Stat } from '@/types';

const stats: Stat[] = [
  { value: '500+', label: 'Active Clients' },
  { value: '5+', label: 'Years Experience' },
  { value: '80%+', label: 'Success Rate' },
];

const features = [
  '✓ SEBI Registered Research Analyst',
  '✓ 80%+ accuracy on trading calls',
  '✓ Risk-first approach to trading',
  '✓ Dedicated support via WhatsApp & Telegram',
  '✓ Daily market updates and insights',
  '✓ Transparent performance tracking',
];

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Why Choose TradeAssist India?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trusted by 500+ traders across India for reliable market guidance
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              With over <strong className="text-emerald-600">5 years</strong> of proven experience
              in Indian stock markets, we provide professional trading assistance to help you
              navigate the complexities of NSE and BSE with confidence.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Our data-driven approach combines technical analysis, fundamental research, and strict
              risk management to deliver consistent results for our clients.
            </p>

            <ul className="space-y-3">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start text-lg text-gray-700">
                  <span className="text-emerald-600 mr-2 text-xl font-bold">
                    {feature.split(' ')[0]}
                  </span>
                  <span>{feature.substring(2)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-4xl font-bold text-emerald-600 mb-2">{stat.value}</h3>
                <p className="text-gray-700 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
