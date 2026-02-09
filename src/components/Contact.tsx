import type { ContactMethod } from '@/types';

const contactMethods: ContactMethod[] = [
  {
    icon: '📧',
    label: 'info@tradeassistindia.com',
    href: 'mailto:info@tradeassistindia.com',
    type: 'email',
  },
  {
    icon: '💬',
    label: 'WhatsApp: +91 98765 43210',
    href: 'https://wa.me/919876543210',
    type: 'whatsapp',
  },
  {
    icon: '✈️',
    label: 'Join Telegram Channel',
    href: 'https://t.me/tradeassistindia',
    type: 'telegram',
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-emerald-400">
          Ready to Transform Your Trading?
        </h2>
        <p className="text-xl mb-12 text-gray-300">
          Join 500+ successful traders and start your journey to consistent profits
        </p>

        <div className="grid sm:grid-cols-3 gap-6">
          {contactMethods.map((method, index) => (
            <a
              key={index}
              href={method.href}
              target={method.type !== 'email' ? '_blank' : undefined}
              rel={method.type !== 'email' ? 'noopener noreferrer' : undefined}
              className="bg-white text-slate-900 p-6 rounded-xl hover:bg-emerald-500 hover:text-white transition-all duration-300 hover:scale-105 shadow-lg group"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {method.icon}
              </div>
              <div className="font-semibold">{method.label}</div>
            </a>
          ))}
        </div>

        <div className="mt-12 p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
          <p className="text-lg">
            <strong className="text-emerald-400">Limited Time Offer:</strong> Get 20% off on your
            first month when you sign up this week!
          </p>
        </div>
      </div>
    </section>
  );
}
