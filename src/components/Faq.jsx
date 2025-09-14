import React, { useState } from 'react';

const qa = [
  { q: 'What are opening hours?', a: 'Daily 09:00–19:00. Last entry at 18:00.' },
  { q: 'Is parking available?', a: 'Yes, paid parking by the main gate. Members park free.' },
  { q: 'Can I bring pets?', a: 'Only service animals are allowed inside the gardens.' },
  { q: 'Are paths accessible?', a: 'Most routes are wheelchair-friendly. Ask at info desk for map.' },
];

function Item({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 py-4">
      <button className="w-full text-left flex items-center justify-between" onClick={() => setOpen(!open)}>
        <span className="font-medium">{q}</span>
        <span className="ml-4">{open ? '−' : '+'}</span>
      </button>
      {open && <p className="mt-2 text-sm text-gray-700">{a}</p>}
    </div>
  );
}

export default function Faq() {
  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="text-3xl font-bold text-center">Frequently Asked Questions</h2>
        <div className="mt-6 card p-4">
          {qa.map(x => <Item key={x.q} {...x} />)}
        </div>
      </div>
    </section>
  );
}
