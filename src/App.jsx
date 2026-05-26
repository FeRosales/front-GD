import React, { useState } from 'react';
import { Music, Calendar, Sparkles, MapPin, Phone, ShoppingCart, Clock, CheckCircle, ChevronRight, HelpCircle, Star, Shield, BookOpen } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('inicio');
  const [cotizacionCabinas, setCotizacionCabinas] = useState([]);
  const [loadingPago, setLoadingPago] = useState(false);
  
  // Estado para el formulario de Leads y Contratación Completa
  const [datosEvento, setDatosEvento] = useState({
    nombre: '', telefono: '', correo: '', fecha: '', tipo: 'Boda',
    locacion: 'Interior', personas: 50, horas: 5, direccion: ''
  });

  // CATÁLOGO COMPLETO - Vinculado a tus archivos reales independientes
  const cabinas = [
    { 
      id: 1, 
      nombre: "Cabina DJ Negra Triángulos", 
      precio: 3000, 
      imagen: "/cabina-negra-triangulos.jpeg", 
      medidas: "1.02m alto x 1m largo x 50cm ancho", 
      tags: ["Negra", "Triángulos 3D"], 
      desc: "Estructura geométrica poligonal moderna en color negro mate." 
    },
    { 
      id: 2, 
      nombre: "Mesa de Trabajo Cabinas DJ", 
      precio: 2500, 
      imagen: "/mesa-trabajo.jpeg", 
      medidas: "90cm alto x 1.20m largo x 60cm ancho", 
      tags: ["Negra", "Uso Rudo"], 
      desc: "Mesa estructural reforzada ideal para controladores pesados y mezcladoras profesionales." 
    },
    { 
      id: 3, 
      nombre: "Cabina DJ Negra Diamante Frente", 
      precio: 3200, 
      imagen: "/cabina-negra-diamante.jpeg", 
      medidas: "1.02m alto x 1m largo x 50cm ancho", 
      tags: ["Negra", "Diamante 3D"], 
      desc: "Patrón tridimensional de diamantes oscuros que juega dinámicamente con la iluminación." 
    },
    { 
      id: 4, 
      nombre: "Cabina DJ Oro Espejo Premium", 
      precio: 3500, 
      imagen: "/cabina-oro-espejo.jpeg", 
      medidas: "1.02m alto x 1m largo x 50cm ancho", 
      tags: ["Oro", "Espejo", "Premium"], 
      desc: "Acabado de gala reflectante dorado de alta gama. Máxima elegancia visual." 
    },
    { 
      id: 5, 
      nombre: "Cabina DJ Blanca Triángulos", 
      precio: 3000, 
      imagen: "/cabina-blanca-triangulos.jpeg", 
      medidas: "1.02m alto x 1m largo x 50cm ancho", 
      tags: ["Blanca", "Triángulos 3D"], 
      desc: "Líneas poligonales limpias en color blanco brillante para eventos de día o bodas." 
    },
    { 
      id: 6, 
      nombre: "Cabina DJ Blanca Diamante Frente", 
      precio: 3200, 
      imagen: "/cabina-blanca-diamante.jpeg", 
      medidas: "1.02m alto x 1m largo x 50cm ancho", 
      tags: ["Blanca", "Diamante"], 
      desc: "Módulo frontal diamantado texturizado con gran dispersión y rebote de luces LED." 
    },
    { 
      id: 7, 
      nombre: "Cabina DJ Blanca 4 Diamantes Frente", 
      precio: 3200, 
      imagen: "/cabina-blanca-4diamantes.jpeg", 
      medidas: "1.02m alto x 1m largo x 50cm ancho", 
      tags: ["Blanca", "4 Diamantes"], 
      desc: "Diseño estructural premium segmentado en cuatro paneles diamantados simétricos." 
    }
  ];

  const faqs = [
    { q: "¿Cuántas personas abarca el servicio?", a: "Nuestros sistemas cubren desde 10 hasta más de 300 personas con ajuste de potencia sonora y staff logístico dedicado." },
    { q: "¿Es para espacio abierto o cerrado?", a: "Operamos en ambos entornos. Diseñamos la acústica e iluminación dependiendo si es en interior (salones, residencias) o exterior (jardines, terrazas, pool parties)." },
    { q: "¿Qué tipo de eventos manejan?", a: "Especialistas en Bodas, Cumpleaños, Eventos Privados, Corporativos y fiestas de fin de año." }
  ];

  const calcularTotalServicio = () => {
    let base = 7500; // Producción Premium por defecto
    let extras = Math.max(0, datosEvento.horas - 5) * 1200;
    
    let recargo = 0;
    if (datosEvento.personas > 100 && datosEvento.personas <= 200) recargo = 3000;
    else if (datosEvento.personas > 200 && datosEvento.personas <= 300) recargo = 5500;
    else if (datosEvento.personas > 300) recargo = 7500;

    return base + extras + recargo;
  };

  const procesarPagoAnticipo = async () => {
    if (!datosEvento.nombre || !datosEvento.telefono || !datosEvento.correo) {
      alert("Por favor, completa Nombre, Teléfono y Correo en la pestaña 'Contratar Evento' para poder apartar la fecha.");
      return;
    }
    setLoadingPago(true);
    try {
      const response = await fetch('http://localhost:3000/api/payments/create-preference', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          titulo: `Anticipo Evento DJ Gustavo - ${datosEvento.nombre}`,
          precio: 1500,
          cantidad: 1
        })
      });
      const data = await response.json();
      if (data.id) {
        window.location.href = `https://www.mercadopago.com.mx/checkout/v1/redirect?pref_id=${data.id}`;
      } else {
        alert("Error: El servidor no generó el identificador de Mercado Pago.");
      }
    } catch (err) {
      alert("Error: No se pudo conectar con el Backend en el puerto 3000.");
    } finally {
      setLoadingPago(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070707] text-white font-sans flex flex-col items-center selection:bg-[#00FFFF] selection:text-black">
      
      {/* NAVBAR */}
      <nav className="w-full bg-black/90 backdrop-blur-md sticky top-0 z-50 border-b border-zinc-900 px-6 py-4 flex justify-center">
        <div className="w-full max-w-6xl flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('inicio')}>
            <img src="/logo.jpeg" alt="GDL Logo" className="w-10 h-10 rounded-full object-cover border border-[#00FFFF]" />
            <div>
              <span className="text-xl font-black tracking-tighter block">GDL</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#00FFFF] font-bold block -mt-1">DJ VERSÁTIL</span>
            </div>
          </div>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest items-center">
            <button onClick={() => setActiveTab('inicio')} className={activeTab === 'inicio' ? 'text-[#00FFFF]' : 'text-zinc-400 hover:text-white transition-colors'}>Inicio</button>
            <button onClick={() => setActiveTab('cabinas')} className={activeTab === 'cabinas' ? 'text-[#00FFFF]' : 'text-zinc-400 hover:text-white transition-colors'}>Renta de Cabinas</button>
            <button onClick={() => setActiveTab('cotizar')} className={activeTab === 'cotizar' ? 'text-[#00FFFF]' : 'text-zinc-400 hover:text-white transition-colors'}>Contratar Evento</button>
            <button onClick={() => setActiveTab('blog')} className={activeTab === 'blog' ? 'text-[#00FFFF]' : 'text-zinc-400 hover:text-white transition-colors'}><BookOpen size={14} className="inline mr-1" /> Blog</button>
            <button onClick={() => setActiveTab('admin')} className="text-[10px] border border-zinc-800 px-2.5 py-1 rounded-md text-zinc-600 hover:border-[#00FFFF] hover:text-[#00FFFF] transition-all">Admin</button>
          </div>
        </div>
      </nav>

      {/* CONTENEDOR PRINCIPAL */}
      <main className="w-full max-w-6xl p-6 md:py-12 flex-grow">
        
        {/* SECCIÓN 1: INICIO */}
        {activeTab === 'inicio' && (
          <div className="space-y-20 animate-in fade-in duration-500">
            
            {/* HERO PRINCIPAL: CUBRE TU IMAGEN DEL MEZCLADOR REAL */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 relative h-[400px] md:h-[480px] rounded-[36px] overflow-hidden border border-zinc-800 shadow-2xl bg-zinc-950">
                {/* Cargando tu foto del controlador Denon DJ con las luces moradas en el fondo del Hero */}
                <img src="/controlador-denon.jpg" className="w-full h-full object-cover opacity-85" alt="Controlador Denon DJ Gustavo Delgadillo" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-transparent"></div>
                <div className="absolute bottom-8 left-8">
                  <span className="bg-[#00FFFF] text-black font-black text-[9px] px-3 py-1 rounded-full uppercase tracking-widest">Setup Profesional</span>
                  <h1 className="text-4xl font-black uppercase italic leading-none text-white mt-3">GUSTAVO<br/><span className="text-[#00FFFF]">DELGADILLO</span></h1>
                  <p className="text-zinc-400 text-xs mt-1 font-medium tracking-wide">DJ Versátil & Producción Premium</p>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6 text-left">
                <span className="bg-zinc-900 border border-zinc-800 text-[#00FFFF] font-bold text-[10px] px-4 py-2 rounded-full uppercase tracking-widest">Venta y Contratación Directa</span>
                <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight">Servicio de Producción &<br/><span className="text-[#00FFFF]">Fabricación de Cabinas</span></h2>
                <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                  Convierte tu evento en una experiencia inolvidable en la CDMX. No se trata solo de poner canciones, sino de leer al público de forma milimétrica, mantener la energía en el punto más alto y lograr que cada momento tenga el impacto visual y sonoro que merece.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button onClick={() => setActiveTab('cotizar')} className="flex-1 bg-[#00FFFF] text-black font-black py-4 rounded-xl flex items-center justify-center gap-2 tracking-wide uppercase text-xs shadow-lg shadow-cyan-500/20">
                    Cotizar Servicios <ChevronRight size={16} />
                  </button>
                  <a href="https://wa.me/5215500000000" target="_blank" rel="noreferrer" className="flex-1 border border-zinc-800 bg-zinc-900/40 text-white font-black py-4 rounded-xl text-xs uppercase tracking-wide flex items-center justify-center gap-2 hover:border-[#00FFFF] transition-all">
                    <Phone size={14} fill="white"/> WhatsApp Directo
                  </a>
                </div>
              </div>
            </div>

            {/* SECCIÓN PRECIOS */}
            <div className="space-y-8 text-left">
              <h3 className="text-2xl font-black uppercase tracking-wide">Precios de Renta y Producción para <span className="text-[#00FFFF]">CDMX</span></h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-3xl flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start border-b border-zinc-800 pb-4">
                      <div>
                        <h4 className="text-lg font-black uppercase text-white">Servicio DJ Base</h4>
                        <span className="text-[11px] text-zinc-500">Perfecto para salones y residencias</span>
                      </div>
                      <span className="text-2xl font-black text-[#00FFFF]">$5,500 <span className="text-xs font-normal text-zinc-600">/ 5 hrs</span></span>
                    </div>
                    <ul className="text-xs text-zinc-400 space-y-2">
                      <li>• 5 Horas completas de mezcla continua con repertorio musical versátil.</li>
                      <li>• Montaje estético de Cabina DJ estructural a elección.</li>
                      <li>• Sistema de Audio Profesional nítido de excelente fidelidad acústica.</li>
                      <li>• Iluminación perimetral ambiental LED rítmica básica.</li>
                      <li className="text-zinc-500 font-bold">• Hora extra de servicio adicional: $1,200</li>
                    </ul>
                  </div>
                  <button onClick={() => setActiveTab('cotizar')} className="w-full bg-zinc-800 hover:bg-white hover:text-black font-black py-3 rounded-xl text-xs uppercase tracking-wider transition-all mt-6">Configurar Plan Base</button>
                </div>

                <div className="bg-gradient-to-b from-zinc-900/80 to-black border-2 border-[#00FFFF]/20 p-6 rounded-3xl flex flex-col justify-between shadow-xl shadow-cyan-500/5">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start border-b border-zinc-800 pb-4">
                      <div>
                        <h4 className="text-lg font-black uppercase text-[#00FFFF]">Producción Premium</h4>
                        <span className="text-[11px] text-zinc-400">Infraestructura completa masiva de alto nivel</span>
                      </div>
                      <span className="text-2xl font-black text-white">$7,500 <span className="text-xs font-normal text-zinc-400">/ 5 hrs</span></span>
                    </div>
                    <ul className="text-xs text-zinc-300 space-y-2">
                      <li>• Todo lo del plan Base más ráfagas de efectos visuales atmosféricos.</li>
                      <li>• Cobertura acústica reforzada con sistema pesado de 4 Bocinas de alta potencia.</li>
                      <li>• Efectos pirotécnicos con Chisperos controlados de chispa fría.</li>
                      <li>• Shows de ráfagas con Máquinas de Humo profesional y disparos de CO2.</li>
                      <li>• Estructuras metálicas con Cabezas Robóticas móviles y Lasers.</li>
                      <li className="text-[#00FFFF] font-bold">• Hora extra de servicio adicional: $1,200</li>
                    </ul>
                  </div>
                  <button onClick={() => setActiveTab('cotizar')} className="w-full bg-[#00FFFF] text-black font-black py-3 rounded-xl text-xs uppercase tracking-wider shadow-md shadow-cyan-500/10 mt-6">Configurar Plan Premium</button>
                </div>
              </div>
            </div>

            {/* LEADS Y FAQS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-6 border-t border-zinc-900">
              <div className="space-y-4 text-left">
                <h3 className="text-lg font-black uppercase tracking-wider text-[#00FFFF]">Preguntas Frecuentes (FAQs)</h3>
                <div className="space-y-3">
                  {faqs.map((faq, idx) => (
                    <div key={idx} className="bg-zinc-900/30 p-4 rounded-xl border border-zinc-800">
                      <h4 className="text-xs font-bold uppercase text-white flex items-center gap-2"><HelpCircle size={14} className="text-[#00FFFF]"/> {faq.q}</h4>
                      <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6 text-left flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-lg font-black uppercase tracking-wider text-zinc-400">Google Business <span className="text-[#00FFFF]">Reviews</span></h3>
                  <div className="bg-zinc-900/30 p-5 rounded-2xl border border-zinc-800 space-y-3">
                    <div className="flex text-amber-400 gap-1"><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/></div>
                    <p className="text-xs text-zinc-400 italic">"El show de CO2 en vivo y las cabezas robóticas hicieron lucir increíble la pista de baile. El audio de Gustavo es de excelente fidelidad."</p>
                    <span className="text-[10px] uppercase text-[#00FFFF] font-bold block">— Reseña de Google Business</span>
                  </div>
                </div>
                <div className="p-4 bg-zinc-900/40 border border-zinc-800 rounded-xl flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold block text-white">Galería e Instagram</span>
                    <span className="text-zinc-500 text-[11px]">Sigue nuestras actualizaciones y videos de shows reales en vivo.</span>
                  </div>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="bg-zinc-800 text-white font-bold px-4 py-2 rounded-lg">Instagram</a>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* SECCIÓN 2: CABINAS */}
        {activeTab === 'cabinas' && (
          <div className="animate-in fade-in duration-300 text-left">
            <h2 className="text-2xl font-black uppercase">Renta y Fabricación de <span className="text-[#00FFFF]">Cabinas DJ</span></h2>
            <p className="text-zinc-500 text-xs mt-1 mb-8">
              Muebles fabricados a la medida. Entrega a domicilio gratis a 5km del Estadio Azteca (CDMX). Resto de CDMX: $200. <br/>
              Distribución con bodegas físicas en Querétaro y Guadalajara. Para envíos nacionales al resto de la república cotizar vía WhatsApp.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cabinas.map(cabina => (
                <div key={cabina.id} className="bg-zinc-900/40 rounded-2xl overflow-hidden border border-zinc-800 flex flex-col justify-between hover:border-zinc-700 transition-all">
                  <div className="h-52 bg-zinc-950 overflow-hidden relative">
                    <img src={cabina.imagen} alt={cabina.nombre} className="w-full h-full object-cover" onError={(e) => e.target.src='https://via.placeholder.com/400x300?text=Cabina+DJ+GDL'} />
                  </div>
                  <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1">
                        {cabina.tags.map((t, i) => <span key={i} className="text-[9px] font-black uppercase px-2 py-0.5 bg-black border border-zinc-800 text-[#00FFFF] rounded">{t}</span>)}
                      </div>
                      <h3 className="text-sm font-bold text-white">{cabina.nombre}</h3>
                      <p className="text-xs text-zinc-400 leading-relaxed">{cabina.desc}</p>
                      <span className="text-[11px] text-zinc-500 block font-mono">📐 Medidas: {cabina.medidas}</span>
                    </div>
                    <div className="pt-3 border-t border-zinc-800 flex justify-between items-center">
                      <span className="text-lg font-black text-[#00FFFF]">${cabina.precio.toLocaleString()} <span className="text-[10px] text-zinc-600">MXN</span></span>
                      <button 
                        onClick={() => { setCotizacionCabinas([...cotizacionCabinas, cabina]); alert(`${cabina.nombre} añadida a tu cotización.`); }}
                        className="bg-white text-black font-black px-4 py-2 rounded-lg text-[10px] uppercase hover:bg-[#00FFFF] transition-colors"
                      >
                        Añadir
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECCIÓN 3: COTIZAR */}
        {activeTab === 'cotizar' && (
          <div className="animate-in fade-in duration-300 text-left grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl font-black uppercase">Formulario de <span className="text-[#00FFFF]">Contratación</span></h2>
              <div className="bg-zinc-900/40 p-6 rounded-3xl border border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Nombre Completo *</label>
                  <input type="text" value={datosEvento.nombre} onChange={e=>setDatosEvento({...datosEvento, nombre: e.target.value})} className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-[#00FFFF] focus:outline-none" placeholder="Nombre completo" />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Teléfono Móvil *</label>
                  <input type="tel" value={datosEvento.telefono} onChange={e=>setDatosEvento({...datosEvento, telefono: e.target.value})} className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-[#00FFFF] focus:outline-none" placeholder="5512345678" />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Correo Electrónico *</label>
                  <input type="email" value={datosEvento.correo} onChange={e=>setDatosEvento({...datosEvento, correo: e.target.value})} className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-[#00FFFF] focus:outline-none" placeholder="correo@ejemplo.com" />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Fecha del Evento</label>
                  <input type="date" value={datosEvento.fecha} onChange={e=>setDatosEvento({...datosEvento, fecha: e.target.value})} className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-[#00FFFF] focus:outline-none" />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Tipo de Evento</label>
                  <select value={datosEvento.tipo} onChange={e=>setDatosEvento({...datosEvento, tipo: e.target.value})} className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-[#00FFFF] focus:outline-none">
                    <option>Boda</option><option>Cumpleaños</option><option>Evento Privado</option><option>Pool Party</option><option>Corporativo</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Entorno</label>
                  <select value={datosEvento.locacion} onChange={e=>setDatosEvento({...datosEvento, locacion: e.target.value})} className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-[#00FFFF] focus:outline-none">
                    <option>Interior</option><option>Exterior</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Cantidad de Horas (Min: 5)</label>
                  <div className="flex justify-between items-center bg-black p-1.5 rounded-xl border border-zinc-800">
                    <button onClick={()=>setDatosEvento({...datosEvento, horas: Math.max(5, datosEvento.horas - 1)})} className="px-3 py-1 bg-zinc-900 rounded font-bold hover:text-white">-</button>
                    <span className="text-xs font-mono">{datosEvento.horas} Horas</span>
                    <button onClick={()=>setDatosEvento({...datosEvento, horas: datosEvento.horas + 1})} className="px-3 py-1 bg-[#00FFFF] text-black rounded font-bold">+</button>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Número de Personas (Aforo)</label>
                  <input type="number" value={datosEvento.personas} onChange={e=>setDatosEvento({...datosEvento, personas: Number(e.target.value)})} className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-[#00FFFF] focus:outline-none" />
                  <span className="text-[10px] text-zinc-500 mt-1 block">Escalas: 10-100 (base) | 100-200 (+$3K) | 200-300 (+$5.5K) | más de 300 (+$7.5K)</span>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Dirección Exacta del Evento</label>
                  <textarea value={datosEvento.direccion} onChange={e=>setDatosEvento({...datosEvento, direccion: e.target.value})} className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-[#00FFFF] focus:outline-none h-20" placeholder="Calle, número, colonia..." />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl space-y-6 shadow-xl">
                <span className="text-xs font-black uppercase text-[#00FFFF] tracking-widest block border-b border-zinc-800 pb-2">Resumen Financiero</span>
                <div className="space-y-3 text-xs text-zinc-400">
                  <div className="flex justify-between border-b border-zinc-800/40 pb-2">
                    <div>
                      <span className="font-bold text-white block">Servicio DJ Premium Base</span>
                      <span className="text-[10px] text-zinc-500">Pirotecnia, Humo, CO2, 4 Bocinas, Chisperos, Robots, Lasers</span>
                    </div>
                    <span className="font-bold text-white">$7,500</span>
                  </div>
                  {datosEvento.horas > 5 && (
                    <div className="flex justify-between border-b border-zinc-800/40 pb-2">
                      <span>{datosEvento.horas - 5} Horas Extra ($1,200/hr):</span>
                      <span className="font-bold text-white">${((datosEvento.horas - 5) * 1200).toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between pb-2">
                    <span>Ajuste por Aforo ({datosEvento.personas} pax):</span>
                    <span className="font-bold text-white">
                      {datosEvento.personas <= 100 ? '$0' : datosEvento.personas <= 200 ? '+$3,000' : datosEvento.personas <= 300 ? '+$5,500' : '+$7,500'}
                    </span>
                  </div>
                </div>
                <div className="border-t border-zinc-800 pt-4 space-y-2">
                  <div className="flex justify-between text-zinc-500 text-xs">
                    <span>Total Estimado:</span>
                    <span className="font-bold text-white">${calcularTotalServicio('premium').toLocaleString()} MXN</span>
                  </div>
                  <div className="flex justify-between items-center text-white">
                    <span className="text-xs font-black uppercase">Anticipo:</span>
                    <span className="text-2xl font-black text-[#00FFFF]">$1,500 <span className="text-xs font-normal text-zinc-500">MXN</span></span>
                  </div>
                </div>
                <div className="space-y-3">
                  <button onClick={procesarPagoAnticipo} disabled={loadingPago} className="w-full bg-[#00FFFF] text-black font-black py-4 rounded-xl text-xs uppercase tracking-widest shadow-lg">
                    {loadingPago ? "Procesando..." : "Apartar Fecha ($1,500)"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SECCIÓN BLOG Y ADMIN */}
        {activeTab === 'blog' && (
          <div className="animate-in fade-in duration-300 text-left space-y-6">
            <h2 className="text-2xl font-black uppercase">Blog de <span className="text-[#00FFFF]">Producción</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6">
                <h3 className="text-base font-bold text-white">El impacto de las cabinas 3D en CDMX</h3>
                <p className="text-xs text-zinc-400 mt-2">Distribución de iluminación LED sobre paneles geométricos.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'admin' && (
          <div className="animate-in fade-in duration-300 text-left max-w-md mx-auto">
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl space-y-4">
              <h3 className="text-sm font-black uppercase tracking-wider text-[#00FFFF]">Panel Seguro</h3>
              <button onClick={()=>alert("Ventas ordenadas.")} className="w-full bg-[#00FFFF] text-black font-black py-3 rounded-xl text-xs uppercase">Ingresar</button>
            </div>
          </div>
        )}

      </main>

    </div>
  );
}
