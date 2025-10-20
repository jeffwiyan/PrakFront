export interface Collection {
  id: number;
  title: string;
  slug: string;
  description: string;
  imageUrl: string;
  items: { name: string; type: string }[];
}

// Data fiktif untuk koleksi
export const collectionsData: Collection[] = [
  {
    id: 1,
    title: "Koleksi Musim Semi 2025",
    slug: "spring-2025",
    description: "Menyambut musim dengan warna-warna pastel yang lembut, kain linen yang ringan, dan siluet yang mengalir. Koleksi ini adalah perwujudan dari awal yang baru.",
    imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzEyN3wwfDF8c2VhcmNofDR8fG1pbmltYWxpc3QlMjBmYXNoaW9ufGVufDB8fHx8MTcyOTQwMzk3MHww&ixlib=rb-4.0.3&q=80&w=1600",
    items: [
      { name: "Linen Shirt", type: "Kemeja" },
      { name: "A-Line Skirt", type: "Rok" },
      { name: "Pastel Blouse", type: "Blus" },
    ]
  },
  {
    id: 2,
    title: "Koleksi Musim Panas 2025",
    slug: "summer-2025",
    description: "Warna-warna cerah, motif tropis, dan bahan katun yang sejuk. Koleksi ini dirancang untuk hari-hari cerah dan malam yang hangat di tepi pantai.",
    imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzEyN3wwfDF8c2VhcmNofDR8fG1pbmltYWxpc3QlMjBmYXNoaW9ufGVufDB8fHx8MTcyOTQwMzk3MHww&ixlib=rb-4.0.3&q=80&w=1600",
    items: [
      { name: "Tropical Print Dress", type: "Gaun" },
      { name: "Cotton Shorts", type: "Celana Pendek" },
      { name: "Straw Hat", type: "Aksesori" },
    ]
  },
  {
    id: 3,
    title: "Koleksi 'Urban Elegance'",
    slug: "urban-elegance",
    description: "Koleksi kapsul yang berfokus pada pakaian kerja modern. Potongan yang tajam, warna netral, dan bahan premium untuk profesional di perkotaan.",
    imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzEyN3wwfDF8c2VhcmNofDR8fG1pbmltYWxpc3QlMjBmYXNoaW9ufGVufDB8fHx8MTcyOTQwMzk3MHww&ixlib=rb-4.0.3&q=80&w=1600",
    items: [
      { name: "Structured Blazer", type: "Jaket" },
      { name: "Wide-Leg Trousers", type: "Celana" },
      { name: "Silk Camisole", type: "Atasan" },
    ]
  },
];