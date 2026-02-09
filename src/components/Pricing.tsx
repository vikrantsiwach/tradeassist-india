import type { PricingPlan } from '@/types';

const plans: PricingPlan[] = [
  {
    name: 'Basic',
    price: '2,999',
    period: 'month',
    features: [
      'Daily market analysis for NSE & BSE',
      '5-7 intraday trading calls per week',
      'Technical chart analysis',
      'Telegram group access',
      'Email support',
    ],
  },
  {
    name: 'Pro',
    price: '5,999',
    period: 'month',
    popular: true,
    features: [
      'Everything in Basic plan',
      '10-15 premium trading calls per week',
      'Options & Futures strategies',
      'Swing trading recommendations',
      'WhatsApp priority support',
      'Weekly market analysis webinar',
      'Risk management guidance',
    ],
  },
  {
    name: 'Elite',
    price: '9,999',
    period: 'month',
    features: [
      'Everything in Pro plan',
      'Unlimited trading calls',
      '1-on-1 personalized mentorship',
      'Custom portfolio management',
      'Direct analyst access',
      'Priority 24/7 support',
      'Quarterly strategy review',
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Flexible Pricing Plans
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the plan that fits your trading goals and budget
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <article
              key={index}
              className={`bg-white p-8 rounded-xl shadow-lg relative transition-all duration-300 hover:shadow-2xl ${
                plan.popular ? 'border-4 border-emerald-500 md:scale-105' : 'hover:-translate-y-2'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-6 py-1 rounded-full text-sm font-bold shadow-lg">
                  Most Popular
                </span>
              )}

              <header className="text-center mb-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{plan.name}</h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold text-emerald-600">₹{plan.price}</span>
                  <span className="text-gray-500 ml-2">/{plan.period}</span>
                </div>
              </header>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-gray-700">
                    <svg
                      className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center font-bold py-3 px-6 rounded-lg transition-all duration-300 ${
                  plan.popular
                    ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg hover:shadow-xl'
                    : 'border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white'
                }`}
              >
                Get Started
              </a>
            </article>
          ))}
        </div>

        <p className="text-center mt-12 text-gray-600">
          All plans include a{' '}
          <strong className="text-emerald-600">7-day money-back guarantee</strong>
        </p>
      </div>
    </section>
  );
}
