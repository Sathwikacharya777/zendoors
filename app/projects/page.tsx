import Image from 'next/image';
import CTASection from '@/components/CTASection';
import projectsData from '@/data/projects.json';

export const metadata = {
  title: "Projects | Zen Doors",
  description: "View our portfolio of residential and commercial projects featuring Zen Doors.",
};

export default function ProjectsPage() {
  return (
    <div className="bg-white">
      <div className="bg-[#f4f2ef] pt-48 pb-32 text-center text-black px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-widest uppercase mb-6 font-sans">Our Projects</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm leading-relaxed tracking-wider">
          A showcase of our finest steel and iron installations.
        </p>
      </div>

      <div className="container mx-auto px-6 py-24">
        <div className="space-y-24">
          {projectsData.map((project, index) => (
            <div key={project.id} className={`flex flex-col md:flex-row gap-16 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="w-full md:w-1/2 relative aspect-[4/3] bg-neutral-100">
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  className="object-cover"
                />
              </div>
              <div className="w-full md:w-1/2">
                <span className="text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase block mb-4">{project.category} - {project.location}</span>
                <h2 className="text-2xl md:text-3xl font-bold tracking-widest uppercase mb-6 font-sans leading-tight">{project.title}</h2>
                <p className="text-neutral-600 leading-relaxed text-sm md:text-base">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CTASection />
    </div>
  );
}
