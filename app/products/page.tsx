import ProductCard from '@/components/ProductCard';
import CTASection from '@/components/CTASection';
import productsData from '@/data/products.json';

export const metadata = {
  title: "Products | Zen Doors",
  description: "Browse our collection of custom steel doors, windows, and iron entry doors.",
};

export default function ProductsPage() {
  return (
    <div className="bg-white">
      <div className="bg-[#f4f2ef] pt-48 pb-32 text-center text-black px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-widest uppercase mb-6 font-sans">Our Products</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm leading-relaxed tracking-wider">
          Explore our range of custom designed luxury steel and iron products.
        </p>
      </div>

      <div className="container mx-auto px-6 py-24 bg-neutral-50">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productsData.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>

      <CTASection />
    </div>
  );
}
