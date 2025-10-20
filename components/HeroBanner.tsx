import React from 'react';

type HeroBannerProps = {
  title: string;
  subtitle?: string;
  imageUrl: string;
  heightClass?: string; // Tipe opsional untuk tinggi
};

export default function HeroBanner({ 
  title, 
  subtitle, 
  imageUrl, 
  heightClass = 'h-[70vh]' // Tinggi default 70%
}: HeroBannerProps) {
  return (
    <section 
      className={`relative ${heightClass} bg-cover bg-center text-white flex items-center`}
      style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${imageUrl})` }}
    >
      <div className="container mx-auto px-6 relative z-10 text-center">
        <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xl md:text-2xl text-gray-200 mt-4 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}