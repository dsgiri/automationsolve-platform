import { Hero } from '../components/Hero';
import { SolutionCard } from '../components/SolutionCard';
import { solutionsData } from '../data';

interface HomeProps {
  onOpenModal: (id: string) => void;
}

export function Home({ onOpenModal }: HomeProps) {
  return (
    <main className="flex-1 w-full relative">
      <Hero />
      
      <section id="suite" className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 w-full relative z-10">
        <div className="max-w-3xl mb-12 md:mb-16 border-l-4 border-orange-500 pl-4 md:pl-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-white tracking-tighter uppercase">Hardware Kits.</h2>
          <p className="text-neutral-400 font-mono text-sm md:text-base leading-relaxed">
            {'>'} 10 ready-to-use monitoring kits. 
            <br />{'>'} True plug-and-play. Select a kit below to view exactly what's included and how to install it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {Object.values(solutionsData).map((solution) => (
            <SolutionCard 
              key={solution.id} 
              solution={solution} 
              onClick={onOpenModal} 
            />
          ))}
        </div>
      </section>
    </main>
  );
}
