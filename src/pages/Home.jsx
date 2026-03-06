import Hero from "../components/Hero";
import CarCard from "../components/CarCard";
import Comparator from "../components/Comparator";
import cars from "../data/cars";

export default function Home() {
  return (
    <main>
      <Hero />

      <section id="models" className="max-w-7xl mx-auto">
        <div className="px-8 py-20">
          <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-3">
            Nos modèles
          </p>
          <h2 className="text-4xl font-bold tracking-tight">La collection</h2>
        </div>

        <div>
          {cars.map((car, index) => (
            <CarCard key={car.id} car={car} index={index} />
          ))}
        </div>
      </section>

      <Comparator />

      <footer className="py-16 text-center border-t border-gray-100">
        <p className="text-xs uppercase tracking-[0.2em] text-gray-300">
          AutoLuxe — 2026
        </p>
      </footer>
    </main>
  );
}
