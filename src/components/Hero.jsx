import React from 'react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1466690672306-5f92132f7248?q=80&w=1600&auto=format&fit=crop"
          alt="Garden landscape"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent"></div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-24 pb-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-bark">
          Breathe, Wander, <span className="text-leaf">Bloom</span>
        </h1>
        <p className="mt-4 text-balance text-gray-700 max-w-2xl mx-auto">
          Discover themed gardens, quiet ponds, and seasonal blossoms in the heart of nature.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <a href="#tickets" className="rounded-xl bg-leaf px-6 py-3 text-white font-medium hover:opacity-90">Get Tickets</a>
          <a href="#gallery" className="rounded-xl border border-gray-200 px-6 py-3 font-medium hover:bg-meadow">Explore Gardens</a>
        </div>
      </div>
    </section>
  );
}
