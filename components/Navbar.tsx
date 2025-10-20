import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white/90 text-brand-dark backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-5 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="font-serif text-3xl font-bold text-brand-dark">
          AuraMode
        </Link>
        {/* Nav Links */}
        <div className="hidden md:flex space-x-8 items-center font-medium">
          <Link href="/" className="hover:text-gray-500">Home</Link>
          <Link href="/about" className="hover:text-gray-500">Tentang Kami</Link>
          <Link href="/collections" className="hover:text-gray-500">Koleksi</Link>
          <Link href="/sustainability" className="hover:text-gray-500">Keberlanjutan</Link>
          <Link href="/careers" className="hover:text-gray-500">Karir</Link>
        </div>
      </div>
    </nav>
  );
}