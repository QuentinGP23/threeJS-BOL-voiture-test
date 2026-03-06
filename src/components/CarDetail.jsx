export default function CarDetail({ car }) {
  return (
    <div className="space-y-10">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-3">
          {car.specs.year}
        </p>
        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4">
          {car.name}
        </h1>
        <p className="text-3xl font-light">
          {car.price.toLocaleString("fr-FR")} €
        </p>
      </div>

      <p className="text-gray-500 text-lg leading-relaxed font-light">
        {car.description}
      </p>

      <div className="grid grid-cols-2 gap-4">
        {Object.entries(car.specs).map(([key, value]) => (
          <div key={key} className="border border-gray-100 rounded-xl p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2">
              {key === "year"
                ? "Année"
                : key === "engine"
                  ? "Moteur"
                  : key === "power"
                    ? "Puissance"
                    : "Transmission"}
            </p>
            <p className="text-gray-900 font-medium">{value}</p>
          </div>
        ))}
      </div>

      <button className="w-full py-4 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition-colors text-sm uppercase tracking-widest">
        Configurer ce modèle
      </button>
    </div>
  );
}
