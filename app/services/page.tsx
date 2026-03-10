import CTASection from '@/components/CTASection';

export const metadata = {
  title: "Services | Zen Doors",
  description: "Our bespoke services for steel doors, windows, and iron entry doors.",
};

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <div className="bg-[#f4f2ef] pt-48 pb-32 text-center text-black px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-widest uppercase mb-6 font-sans">Our Services</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm leading-relaxed tracking-wider">
          Providing end-to-end custom design and manufacturing.
        </p>
      </div>

      <div className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="bg-neutral-50 p-12 text-center border border-neutral-200">
            <div className="w-16 h-16 mx-auto bg-black text-white flex items-center justify-center mb-8 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold tracking-widest uppercase mb-4 font-sans">Custom Design</h3>
            <p className="text-neutral-600 text-sm leading-relaxed">
              We work closely with you, your builder, or architect to design bespoke doors and windows tailored to your home's exact aesthetics and functional needs.
            </p>
          </div>

          <div className="bg-neutral-50 p-12 text-center border border-neutral-200">
            <div className="w-16 h-16 mx-auto bg-black text-white flex items-center justify-center mb-8 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-lg font-bold tracking-widest uppercase mb-4 font-sans">Manufacturing</h3>
            <p className="text-neutral-600 text-sm leading-relaxed">
              Utilising state-of-the-art facilities and experienced artisans, we fabricate our products with precision using premium steel and iron materials.
            </p>
          </div>

          <div className="bg-neutral-50 p-12 text-center border border-neutral-200">
            <div className="w-16 h-16 mx-auto bg-black text-white flex items-center justify-center mb-8 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold tracking-widest uppercase mb-4 font-sans">Delivery & Support</h3>
            <p className="text-neutral-600 text-sm leading-relaxed">
              We safely deliver our packaged products directly to your site across Australia or New Zealand, providing ongoing support for installation teams.
            </p>
          </div>
          
        </div>
      </div>

      <CTASection />
    </div>
  );
}
