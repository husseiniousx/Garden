import React from 'react';

const tiers = [
  {
    name: 'Day Pass',
    price: '$12',
    features: ['All public gardens', 'Café discounts', 'Map & routes'],
    cta: 'Buy Day Pass'
  },
  {
    name: 'Family',
    price: '$30',
    features: ['2 adults + 2 kids', 'Weekend workshops', 'Priority entry'],
    cta: 'Buy Family Pass',
    highlight: true
  },
  {
    name: 'Annual',
    price: '$75',
    features: ['Unlimited entry', 'Members lounge', 'Guest day passes'],
    cta: 'Become a Member'
  }
];

export default function Tickets() {
  return (
    <section id="tickets" className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold">Tickets & Membership</h2>
        <p className="mt-3 text-gray-700">Pick what fits your visit. Upgrade anytime.</p>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {tiers.map(t => (
          <div key={t.name} className={`card p-6 ${t.highlight ? 'ring-2 ring-leaf' : ''}`}>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg">{t.name}</h3>
              <span className="text-leaf font-semibold">{t.price}</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              {t.features.map(f => (
                <li key={f} className="flex items-start gap-2">
                  <span className="mt-0.5">✔</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a href="#" className="mt-6 inline-flex w-full justify-center rounded-xl bg-leaf px-4 py-2 text-white hover:opacity-90">
              {t.cta}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
