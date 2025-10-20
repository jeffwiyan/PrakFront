import React from 'react';
import HeroBanner from '@/components/HeroBanner';
import { collectionsData } from '@/data/collectionsData';
import Link from 'next/link';

export default function CollectionsPage() {
  return (
    <>
      <HeroBanner 
        title="Koleksi Kami"
        subtitle="Temukan desain terbaru kami, dibuat dengan material terbaik dan penuh kesadaran."
        imageUrl="https://images.unsplash.com/photo-1441986300917-64674bd600d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzEyN3wwfDF8c2VhcmNofDV8fGNsb3RoaW5nJTIwc3RvcmV8ZW58MHx8fHwxNzI5NDA1MDE3fDA&ixlib=rb-4.0.3&q=80&w=1600"
        heightClass="h-[60vh]"
      />
      
      {/* Grid Koleksi */}
      <section className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {collectionsData.map((collection) => (
            <div key={collection.id} className="bg-white rounded-lg shadow-xl overflow-hidden group">
              <div className="overflow-hidden h-80">
                <img 
                  src={collection.imageUrl} 
                  alt={collection.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 text-center">
                <h2 className="text-3xl font-serif font-semibold mb-3">{collection.title}</h2>
                <Link
                  href={`/collections/${collection.slug}`}
                  className="font-bold text-blue-700 hover:underline"
                >
                  Jelajahi Koleksi &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}