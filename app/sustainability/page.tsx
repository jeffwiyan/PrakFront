import React from 'react';
import HeroBanner from '@/components/HeroBanner';

export default function SustainabilityPage() {
  return (
    <>
      <HeroBanner 
        title="Keberlanjutan"
        subtitle="Komitmen kami untuk planet yang lebih sehat."
        imageUrl="https://images.unsplash.com/photo-1532986641951-6da3084a516e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzEyN3wwfDF8c2VhcmNofDd8fG5hdHVyZSUyMGZhc2hpb258ZW58MHx8fHwxNzI5NDA0NjU4fDA&ixlib=rb-4.0.3&q=80&w=1600"
        heightClass="h-[60vh]"
      />
      
      <section className="container mx-auto px-6 py-24 max-w-4xl">
        <h2 className="text-4xl font-serif font-bold text-center mb-12">Tiga Pilar Kami</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <h3 className="text-2xl font-serif font-semibold mb-3">Bahan Ramah Lingkungan</h3>
            <p className="text-gray-700">Kami hanya menggunakan bahan alami, daur ulang, atau organik seperti kapas organik, linen, dan TENCEL™.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <h3 className="text-2xl font-serif font-semibold mb-3">Produksi Etis</h3>
            <p className="text-gray-700">Mitra pabrik kami memberikan upah yang adil dan kondisi kerja yang aman. Kami percaya pada transparansi rantai pasok.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <h3 className="text-2xl font-serif font-semibold mb-3">Sirkularitas</h3>
            <p className="text-gray-700">Program daur ulang dan perbaikan kami dirancang untuk memperpanjang umur pakaian Anda dan mengurangi limbah.</p>
          </div>
        </div>
      </section>
    </>
  );
}