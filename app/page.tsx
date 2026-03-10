import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import CTASection from '@/components/CTASection';
import productsData from '@/data/products.json';
import InstagramSection from '@/components/InstagramSection';

export default function Home() {
  const featuredProducts = productsData.slice(0, 4);

  return (
    <div>
      <Hero />
      
      {/* Featured Products */}
      <section className="py-24 bg-white px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase block mb-4">Our Collection</span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-widest uppercase font-sans">Featured Products</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
          
          <div className="text-center mt-16">
            <a href="/products" className="inline-block border border-black text-black px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-colors duration-300">
              View All Products
            </a>
          </div>
        </div>
      </section>

      {/* About Section Teaser */}
      <section className="py-24 bg-neutral-900 text-white px-6">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative aspect-[4/5] overflow-hidden">
            <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop" alt="Zen Doors Craftsmanship" className="object-cover w-full h-full" />
          </div>
          <div className="order-1 md:order-2">
            <span className="text-xs font-semibold tracking-[0.2em] text-neutral-400 uppercase block mb-4">Our Story</span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-widest uppercase mb-8 font-sans leading-tight">Master Craftsmanship</h2>
            <p className="text-neutral-300 mb-8 leading-relaxed max-w-lg">
              We specialise in custom designed luxury steel doors, steel windows and iron entry doors that truly make a statement. Every piece is meticulously crafted to meet exacting standards and your unique vision.
            </p>
            <a href="/about" className="inline-block border border-white text-white px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-colors duration-300">
              Discover Our Story
            </a>
          </div>
        </div>
      </section>

      <Gallery />
      <Testimonials />
      <InstagramSection />
      <CTASection />
    </div>
  );
}
