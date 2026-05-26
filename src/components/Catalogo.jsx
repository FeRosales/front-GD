import React from 'react';
import { ShoppingCart, Ruler, Truck } from 'lucide-react';

const cabinas = [
  {
    id: 1,
    nombre: "Cabina DJ 3D Blanca Diamantes",
    precio: 3000,
    medidas: "1.02m alto x 1m largo x 50cm ancho",
    imagen: "/cabina-blanca-diamantes.jpg",
    tags: ["Blanca", "Diamantes 3D"],
  },
  {
    id: 2,
    nombre: "Cabina DJ Oro Espejo Premium",
    precio: 3500,
    medidas: "1.02m alto x 1m largo x 50cm ancho",
    imagen: "/cabina-oro.jpg",
    tags: ["Oro", "Espejo", "Premium"],
  },
  {
    id: 3,
    nombre: "Cabina DJ 3D Negra Triángulos",
    precio: 3000,
    medidas: "1.02m alto x 1m largo x 50cm ancho",
    imagen: "/cabina-negra.jpg",
    tags: ["Negra", "Triángulos 3D"],
  }
];

export default function Catalogo() {
  return (
    <section id="catalogo" className="py-20 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-wider mb-4">
            Catálogo de <span className="text-brand">Cabinas</span>
          </h2>
          <p className="text-gray-400">Fabricación a la medida. Dale una imagen profesional a tu setup.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cabinas.map((cabina) => (
            <div key={cabina.id} className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden hover:border-brand transition-all duration-300 group">
              <div className="h-64 overflow-hidden relative bg-neutral-800">
                <img 
                  src={cabina.imagen} 
                  alt={cabina.nombre} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Foto+Cabina' }}
                />
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  {cabina.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-bold px-2 py-1 bg-black text-brand rounded-full border border-brand/30">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{cabina.nombre}</h3>
                <ul className="text-sm text-gray-400 space-y-2 mb-6">
                  <li className="flex items-center gap-2"><Ruler size={16} className="text-brand"/> {cabina.medidas}</li>
                  <li className="flex items-start gap-2">
                    <Truck size={16} className="text-brand flex-shrink-0 mt-1"/> 
                    <span>
                      Envío gratis a 5km del Estadio Azteca (CDMX).<br/>
                      <span className="text-xs text-gray-500">Resto de CDMX: $250. Interior cotizar.</span>
                    </span>
                  </li>
                </ul>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-2xl font-black text-white">
                    ${cabina.precio.toLocaleString()} <span className="text-sm font-normal text-gray-500">MXN</span>
                  </span>
                  <button className="bg-brand text-black font-bold p-3 rounded-full hover:bg-white transition-colors">
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
