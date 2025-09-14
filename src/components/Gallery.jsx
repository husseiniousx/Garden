import React from 'react';

const photos = [
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200&auto=format&fit=crop#2',
  'https://images.unsplash.com/photo-1496386261202-687e77c7cf77?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop'
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-meadow">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">The Gardens</h2>
          <p className="mt-3 text-gray-700">
            From rose canopies to bamboo groves—take a peek before you stroll.
          </p>
        </div>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((src, i) => (
            <figure key={i} className="overflow-hidden rounded-2xl shadow-soft border border-gray-100">
              <img src={src} alt={`Garden view ${i + 1}`} className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"/>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
