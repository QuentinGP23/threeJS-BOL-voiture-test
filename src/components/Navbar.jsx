import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight uppercase">
          Auto<span className="font-light">Luxe</span>
        </Link>

        <a
          href="#models"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("models")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="text-xs uppercase tracking-widest text-gray-500 hover:text-gray-900 transition-colors"
        >
          Modèles
        </a>
      </div>
    </nav>
  );
}
