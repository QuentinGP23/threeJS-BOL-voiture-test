import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import CarSnapshot from "./CarSnapshot";

export default function CarCard({ car, index }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <Link
        to={`/car/${car.id}`}
        className="group grid grid-cols-1 lg:grid-cols-2 gap-0 border-b border-gray-100 last:border-b-0 hover:bg-gray-50/50 transition-colors duration-300"
      >
        <div
          className={`relative h-[300px] lg:h-[400px] bg-gradient-to-br from-gray-100 to-gray-50 overflow-hidden ${
            isEven ? "" : "lg:order-2"
          }`}
        >
          <CarSnapshot modelPath={car.modelPath} />
          <div className="absolute bottom-4 right-4">
            <p className="text-xs uppercase tracking-[0.3em] text-gray-400 group-hover:text-gray-600 transition-colors">
              Voir en 3D
            </p>
          </div>
        </div>

        <div
          className={`flex flex-col justify-center px-8 lg:px-16 py-12 ${
            isEven ? "" : "lg:order-1"
          }`}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-3">
            {car.specs.year} — {car.specs.engine}
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4 group-hover:text-gray-600 transition-colors">
            {car.name}
          </h2>
          <p className="text-gray-400 font-light leading-relaxed mb-8 max-w-md">
            {car.description}
          </p>
          <div className="flex items-center justify-between max-w-md">
            <span className="text-2xl font-light">
              {car.price.toLocaleString("fr-FR")} €
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-gray-400 group-hover:text-gray-900 transition-colors flex items-center gap-2">
              Découvrir
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
