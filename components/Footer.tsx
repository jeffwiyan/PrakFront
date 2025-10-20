export default function Footer() {
  return (
    <footer className="bg-brand-dark text-gray-400 py-16">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-serif text-2xl text-white mb-4">AuraMode</h3>
          <p className="text-sm">Elegansi dalam Kesederhanaan.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-4">Perusahaan</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/about" className="hover:text-white">Tentang Kami</a></li>
            <li><a href="/sustainability" className="hover:text-white">Keberlanjutan</a></li>
            <li><a href="/careers" className="hover:text-white">Karir</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-4">Koleksi</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/collections/spring-2025" className="hover:text-white">Musim Semi</a></li>
            <li><a href="/collections/summer-2025" className="hover:text-white">Musim Panas</a></li>
            <li><a href="/collections/urban-elegance" className="hover:text-white">Urban Elegance</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-4">Ikuti Kami</h4>
          <p className="text-sm">Dapatkan inspirasi terbaru di media sosial kami.</p>
        </div>
      </div>
      <div className="container mx-auto px-6 text-center text-xs border-t border-gray-700 pt-8 mt-12">
        <p>&copy; {new Date().getFullYear()} AuraMode. All rights reserved.</p>
      </div>
    </footer>
  );
}