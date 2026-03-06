import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import CarViewer3D from "../components/CarViewer3D";
import cars from "../data/cars";

const viewLabels = {
  front: "Avant",
  rear: "Arrière",
  side: "Profil",
  top: "Dessus",
};

export default function ProductPage() {
  const { id } = useParams();
  const car = cars.find((c) => c.id === id);
  const [selectedColor, setSelectedColor] = useState(null);
  const [cameraPreset, setCameraPreset] = useState(null);
  const [activeAnnotation, setActiveAnnotation] = useState(null);

  if (!car) {
    return (
      <div className="pt-32 text-center">
        <h1 className="text-2xl font-bold mb-4">Modèle introuvable</h1>
        <Link
          to="/"
          className="text-sm uppercase tracking-widest text-gray-400 hover:text-gray-900 transition-colors"
        >
          Retour
        </Link>
      </div>
    );
  }

  return (
    <main className="pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-8">
        <Link
          to="/"
          className="inline-flex items-center text-xs uppercase tracking-widest text-gray-400 hover:text-gray-900 transition-colors mb-8 gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L3 12m0 0l4-5m-4 5h18" />
          </svg>
          Retour
        </Link>

        {/* 3D Viewer */}
        <div className="relative h-[600px] bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 mb-4">
          <CarViewer3D
            modelPath={car.modelPath}
            autoRotate={!cameraPreset}
            controls
            cameraPosition={[4, 2, 4]}
            fov={35}
            targetScale={4}
            rotationSpeed={0.15}
            color={selectedColor}
            showGround
            annotations={car.annotations}
            onAnnotationClick={(ann) =>
              setActiveAnnotation(activeAnnotation?.label === ann.label ? null : ann)
            }
            cameraPreset={cameraPreset}
          />

          {/* Annotation popup */}
          {activeAnnotation && (
            <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-80 bg-white rounded-xl shadow-xl border border-gray-100 p-5 z-20">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-semibold text-sm">{activeAnnotation.label}</h4>
                <button
                  onClick={() => setActiveAnnotation(null)}
                  className="text-gray-400 hover:text-gray-900 text-lg leading-none"
                >
                  ×
                </button>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                {activeAnnotation.description}
              </p>
            </div>
          )}
        </div>

        {/* Camera Views */}
        <div className="flex gap-2 mb-10 flex-wrap">
          <button
            onClick={() => setCameraPreset(null)}
            className={`px-4 py-2 text-xs uppercase tracking-widest rounded-lg border transition-colors ${
              !cameraPreset
                ? "bg-gray-900 text-white border-gray-900"
                : "border-gray-200 text-gray-500 hover:border-gray-400"
            }`}
          >
            Libre
          </button>
          {Object.entries(viewLabels).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setCameraPreset(key)}
              className={`px-4 py-2 text-xs uppercase tracking-widest rounded-lg border transition-colors ${
                cameraPreset === key
                  ? "bg-gray-900 text-white border-gray-900"
                  : "border-gray-200 text-gray-500 hover:border-gray-400"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Details */}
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
                    {key === "year" ? "Année" : key === "engine" ? "Moteur" : key === "power" ? "Puissance" : "Transmission"}
                  </p>
                  <p className="text-gray-900 font-medium">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Configurator */}
          <div className="space-y-10">
            <div>
              <h3 className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-5">
                Couleur de carrosserie
              </h3>
              <div className="flex gap-3 flex-wrap">
                {car.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`w-10 h-10 rounded-full border-2 transition-all hover:scale-110 ${
                      selectedColor === c
                        ? "border-gray-900 scale-110 ring-2 ring-gray-300 ring-offset-2"
                        : "border-gray-200"
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
                {selectedColor && (
                  <button
                    onClick={() => setSelectedColor(null)}
                    className="px-3 py-1 text-xs text-gray-400 hover:text-gray-900 transition-colors"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-5">
                Points d'intérêt
              </h3>
              <div className="space-y-3">
                {car.annotations.map((ann, i) => (
                  <button
                    key={i}
                    onClick={() =>
                      setActiveAnnotation(activeAnnotation?.label === ann.label ? null : ann)
                    }
                    className={`w-full text-left p-4 rounded-xl border transition-colors ${
                      activeAnnotation?.label === ann.label
                        ? "border-gray-900 bg-gray-50"
                        : "border-gray-100 hover:border-gray-300"
                    }`}
                  >
                    <p className="font-medium text-sm mb-1">{ann.label}</p>
                    <p className="text-gray-400 text-xs">{ann.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <button className="w-full py-4 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition-colors text-sm uppercase tracking-widest">
              Configurer ce modèle
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
