import HeroBanner from "@/components/HeroBanner";
import Link from "next/link";
import { collectionsData } from "@/data/collectionsData";

export default function Home() {
  const featuredCollection = collectionsData[0]; // Ambil koleksi Musim Semi

  return (
    <>
      {/* 1. Halaman Awal - Hero Banner */}
      <HeroBanner 
        title="Elegansi dalam Kesederhanaan"
        subtitle="Temukan gaya Anda dengan koleksi kami yang dibuat secara sadar, dirancang untuk bertahan lama."
        imageUrl="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzEyN3wwfDF8c2VhcmNofDR8fG1pbmltYWxpc3QlMjBmYXNoaW9ufGVufDB8fHx8MTcyOTQwMzk3MHww&ixlib=rb-4.0.3&q=80&w=1600"
      />

      {/* 2. Koleksi Unggulan (Featured) */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-serif font-bold text-center mb-12">
            Koleksi Unggulan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Gambar Koleksi */}
            <div className="overflow-hidden rounded-lg shadow-xl">
              <img src={featuredCollection.imageUrl} alt={featuredCollection.title} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"/>
            </div>
            {/* Deskripsi Koleksi */}
            <div className="text-left">
              <h3 className="text-3xl font-serif font-bold mb-4">{featuredCollection.title}</h3>
              <p className="text-lg text-gray-700 mb-8">{featuredCollection.description}</p>
              <Link
                href={`/collections/${featuredCollection.slug}`}
                className="inline-block bg-brand-dark text-white font-bold py-3 px-8 rounded-full hover:bg-gray-700 transition-colors"
              >
                Lihat Koleksi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Komitmen (Tentang Keberlanjutan) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="text-4xl font-serif font-bold mb-6">
            Dibuat dengan Sadar
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Kami berkomitmen pada praktik yang etis dan bahan yang ramah lingkungan. Fashion kami tidak hanya terlihat bagus, tapi juga terasa benar.
          </p>
          <Link
            href="/sustainability"
            className="text-brand-dark font-bold text-lg hover:underline"
          >
            Pelajari Komitmen Kami &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}