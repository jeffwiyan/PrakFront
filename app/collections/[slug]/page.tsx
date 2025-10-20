import { collectionsData, Collection } from '@/data/collectionsData';
import { notFound } from 'next/navigation';
import HeroBanner from '@/components/HeroBanner';
import type { Metadata } from 'next';

type Props = {
  params: { slug: string };
};

// Fungsi untuk mengambil data berdasarkan slug
function getCollectionBySlug(slug: string): Collection | undefined {
  return collectionsData.find((collection) => collection.slug === slug);
}

// (Penting) Memberi tahu Next.js slug apa saja yang ada
export async function generateStaticParams() {
  return collectionsData.map((collection) => ({
    slug: collection.slug,
  }));
}

// (Penting) Membuat metadata dinamis untuk SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const collection = getCollectionBySlug(params.slug);
  if (!collection) return { title: 'Koleksi Tidak Ditemukan' };
  return { 
    title: `${collection.title} | AuraMode`,
    description: collection.description,
  };
}

// Halaman Detail
export default function CollectionDetailPage({ params }: Props) {
  const collection = getCollectionBySlug(params.slug);

  if (!collection) {
    notFound(); // Jika slug tidak ditemukan, tampilkan 404
  }

  return (
    <>
      <HeroBanner 
        title={collection.title}
        subtitle={collection.description}
        imageUrl={collection.imageUrl}
        heightClass="h-[70vh]"
      />

      <section className="container mx-auto px-6 py-24">
        <h2 className="text-3xl font-serif font-bold text-center mb-12">
          Item dalam Koleksi Ini
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {collection.items.map((item) => (
            <div key={item.name} className="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 className="text-xl font-semibold text-brand-dark">{item.name}</h3>
              <p className="text-gray-600">{item.type}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}