import React from 'react';

const items = [
  {
    title: 'Guided Walks',
    text: 'Daily tours with botanists covering seasonal highlights.',
    icon: '🌿'
  },
  {
    title: 'Family Friendly',
    text: 'Play lawns, discovery trails, and weekend workshops.',
    icon: '👨‍👩‍👧'
  },
  {
    title: 'Cafés & Tea',
    text: 'Garden-view cafés with fresh bakes and herbal infusions.',
    icon: '🍵'
  },
  {
    title: 'Accessibility',
    text: 'Wheelchair routes, rest stops, and priority support.',
    icon: '♿'
  },
];

export default function Features() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold">Why Visit Garden Place?</h2>
        <p className="mt-3 text-gray-700">Thoughtfully designed spaces for every mood—quiet, playful, curious.</p>
      </div>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((it) => (
          <div key={it.title} className="card p-6">
            <div className="text-3xl">{it.icon}</div>
            <h3 className="mt-3 font-semibold">{it.title}</h3>
            <p className="mt-2 text-sm text-gray-600">{it.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
