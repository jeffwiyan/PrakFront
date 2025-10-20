import React from 'react';
import HeroBanner from '@/components/HeroBanner';

export default function CareersPage() {
  return (
    <>
      <HeroBanner 
        title="Bergabung dengan Kami"
        subtitle="Jadilah bagian dari tim yang mengubah dunia fashion."
        imageUrl="https://images.unsplash.com/photo-1543269865-cbf427effbad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzEyN3wwfDF8c2VhcmNofDR8fGNyZWF0aXZlJTIwdGVhbXxlbnwwfHx8fDE3Mjk0MDQ4NDN8MA&ixlib=rb-4.0.3&q=80&w=1600"
        heightClass="h-[60vh]"
      />
      
      <section className="container mx-auto px-6 py-24">
        <h2 className="text-4xl font-serif font-bold text-center mb-12">Lowongan Terbuka</h2>
        <div className="max-w-3xl mx-auto">
          {/* Lowongan 1 */}
          <div className="bg-white p-6 rounded-lg shadow-lg mb-6 flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-serif font-semibold text-blue-700">Digital Marketing Manager</h3>
              <p className="text-gray-600">Jakarta, Indonesia | Pemasaran</p>
            </div>
            <a href="#" className="bg-brand-dark text-white font-bold py-2 px-6 rounded-full hover:bg-gray-700">
              Lamar
            </a>
          </div>
          {/* Lowongan 2 */}
          <div className="bg-white p-6 rounded-lg shadow-lg mb-6 flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-serif font-semibold text-blue-700">Fashion Designer (Apparel)</h3>
              <p className="text-gray-600">Bandung, Indonesia | Desain</p>
            </div>
            <a href="#" className="bg-brand-dark text-white font-bold py-2 px-6 rounded-full hover:bg-gray-700">
              Lamar
            </a>
          </div>
          {/* Lowongan 3 */}
          <div className="bg-white p-6 rounded-lg shadow-lg mb-6 flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-serif font-semibold text-blue-700">Sustainability Coordinator</h3>
              <p className="text-gray-600">Jakarta, Indonesia | Operasional</p>
            </div>
            <a href="#" className="bg-brand-dark text-white font-bold py-2 px-6 rounded-full hover:bg-gray-700">
              Lamar
            </a>
          </div>
        </div>
      </section>
    </>
  );
}