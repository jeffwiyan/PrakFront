import React from 'react';
import HeroBanner from '@/components/HeroBanner';

export default function AboutPage() {
  return (
    <>
      <HeroBanner 
        title="Tentang AuraMode"
        subtitle="Menciptakan keindahan yang abadi, secara bertanggung jawab."
        imageUrl="https://images.unsplash.com/photo-1552820728-8b83bb6b773f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzEyN3wwfDF8c2VhcmNofDE1fHxmYXNoaW9uJTIwZGVzaWduJTIwc3R1ZGlvfGVufDB8fHx8MTcyOTQwNDQ4OXww&ixlib=rb-4.0.3&q=80&w=1600"
        heightClass="h-[60vh]"
      />
      
      {/* Sejarah Kami */}
      <section className="container mx-auto px-6 py-24 max-w-3xl text-center">
        <h2 className="text-4xl font-serif font-bold mb-6">Cerita Kami</h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          AuraMode didirikan pada tahun 2020 dengan keyakinan sederhana: fashion haruslah indah, berkualitas tinggi, dan ramah terhadap planet ini. Kami memulai sebagai studio kecil yang berfokus pada bahan-bahan alami dan desain yang tak lekang oleh waktu. Saat ini, kami terus memegang nilai-nilai tersebut, menciptakan pakaian yang Anda akan cintai selama bertahun-tahun mendatang.
        </p>
      </section>

      {/* Visi & Misi */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="text-center">
            <h3 className="text-3xl font-serif font-bold mb-4">Visi Kami</h3>
            <p className="text-lg text-gray-700">Menjadi pelopor global dalam fashion berkelanjutan, menginspirasi lemari pakaian yang lebih sadar di seluruh dunia.</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl font-serif font-bold mb-4">Misi Kami</h3>
            <p className="text-lg text-gray-700">Membuat pakaian yang elegan dan berkualitas dengan dampak lingkungan minimal, mempromosikan transparansi, dan memberdayakan pengrajin kami.</p>
          </div>
        </div>
      </section>
    </>
  );
}