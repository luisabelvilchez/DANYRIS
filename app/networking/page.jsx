"use client"
import { useEffect, useState } from 'react';

// 1. Definimos la data de los productos
const PRODUCTOS_DATA = [
  {
    id: "hex-s",
    nombre: "Cisco",
    descripcion: "Las soluciones de hardware de Cisco representan el estándar de oro en conectividad y redes a nivel mundial. Diseñados para garantizar la continuidad operativa de empresas de todos los tamaños, sus equipos ofrecen la máxima estabilidad, velocidad y protección para tu infraestructura tecnológica.",
    imagenProducto: "/img/servicios/cisconew.webp", // Cambia por tus rutas
    imagenFondo: "linear-gradient(135deg, #1e2229 0%, #0f1115 100%)", // O URL de imagen
    specs: [
      "Conectividad de Alta Disponibilidad: Equipos diseñados para soportar cargas de trabajo críticas las 24 horas del día, minimizando los tiempos de inactividad de tu empresa.",
    "Seguridad Multinivel Integrada: Protección avanzada desde el núcleo de la red, bloqueando amenazas y accesos no autorizados antes de que afecten tus operaciones.",
    "Escalabilidad Empresarial: Soluciones flexibles y modulares que crecen al ritmo de tu negocio, permitiendo expandir tu red de manera fácil y segura.",
    "Gestión y Monitoreo Inteligente: Compatibilidad con herramientas líderes de administración de red para simplificar el control de tus dispositivos y optimizar el rendimiento.",
    "Optimización del Tráfico (QoS): Priorización inteligente del ancho de banda para asegurar que tus llamadas de voz, videoconferencias y sistemas críticos funcionen siempre sin interrupciones."
    ]
  },
  {
    id: "hap-ax3",
    nombre: "Mikrotik",
    descripcion: "MikroTik ofrece soluciones de red profesionales que destacan por su versatilidad inigualable y su potente sistema operativo RouterOS. Es la opción ideal para empresas que buscan un control absoluto sobre su tráfico de red, herramientas avanzadas de enrutamiento y un rendimiento excepcional a un costo altamente competitivo.",
    imagenProducto: "/img/servicios/mikrotik22.webp",
    imagenFondo: "linear-gradient(135deg, #e65c00 0%, #f9d423 100%)",
    specs: [
      "Sistema Operativo RouterOS: Potencia absoluta con licencias de por vida que incluyen funciones avanzadas de enrutamiento, cortafuegos (Firewall), VPN y administración de usuarios sin costos ocultos.",
    "Control de Ancho de Banda y QoS Avanzado: Herramientas líderes en el sector para priorizar el tráfico de red, limitar velocidades por usuario o departamento, y asegurar una distribución de internet equitativa.",
    "Flexibilidad de Configuración: Equipos altamente configurables que se adaptan a cualquier topología de red, permitiendo crear desde portales cautivos (Hotspots) hasta redes privadas virtuales complejas.",
    "Excelente Relación Costo-Rendimiento: Hardware robusto y eficiente que ofrece características de nivel corporativo a una fracción del costo de otras marcas del mercado.",
    "Monitoreo y Herramientas Integradas: Incluye utilidades de diagnóstico en tiempo real y compatibilidad con software de gestión centralizada para facilitar el soporte y la administración remota de tu infraestructura."
    ]
  },
    {
    id: "fortiswitch-108f",
    nombre: "Fortinet",
    descripcion: "Fortinet es el líder global en soluciones de ciberseguridad y protección de redes empresariales. Diseñados para salvaguardar la información más crítica de tu organización, sus equipos unifican la seguridad y el rendimiento de red en una sola plataforma inteligente para combatir las amenazas digitales más sofisticadas.",
    imagenProducto: "/img/servicios/fortinet22.webp",
    imagenFondo: "linear-gradient(135deg, #ffffff 0%, #000000 100%)",
    specs: [
      "Protección contra Amenazas en Tiempo Real: Seguridad perimetral avanzada que bloquea virus, malware, intentos de hackeo y accesos no autorizados antes de que ingresen a tu red local.",
    "Seguridad Unificada de Próxima Generación (NGFW): Integra funciones esenciales como filtrado web, prevención de intrusiones (IPS), antivirus y control de aplicaciones en un solo dispositivo centralizado.",
    "Conectividad VPN Segura y Cifrada: Permite el teletrabajo seguro mediante redes privadas virtuales (VPN) de alto rendimiento, asegurando que el acceso remoto a los datos de la empresa esté siempre protegido.",
    "Sistema Operativo FortiOS: Administración simplificada e intuitiva de toda tu infraestructura de seguridad a través de un único panel de control, facilitando la creación de políticas de seguridad.",
    "Rendimiento de Red sin Sacrificar Seguridad: Procesadores diseñados específicamente para ciberseguridad que analizan el tráfico de datos a velocidades ultra rápidas, garantizando que tu red siga siendo ágil y segura."
    ]
  },
];

export default function equipamientopage() {
  // Estado para controlar qué producto está activo
  const [productoActivo, setProductoActivo] = useState(PRODUCTOS_DATA[0]);
  // Estado para la animación de fade
  const [animando, setAnimando] = useState(false);

  useEffect(() => {
    const elementos = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("reveal-visible");
          }
        });
      },
      { threshold: 0.2 }
    );
    elementos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Manejador del cambio de producto con efecto fade
  const cambiarProducto = (producto) => {
    if (producto.id === productoActivo.id) return;
    setAnimando(true);
    setTimeout(() => {
      setProductoActivo(producto);
      setAnimando(false);
    }, 300); // Tiempo del fade out en ms
  };

  return (
    <>
      {/* Sección del Banner Superior */}
      <div className="background-services py-5 text-white text-center">
        <div className="overlay"></div>
        <div className="first-section">
          <h1 className="primary-services">Networking</h1>
        </div>
      </div>

      {/* ==================================================== */}
      {/* SECCIÓN INTERACTIVA ESTILO MIKROTIK (JUSTO EN EL MEDIO) */}
      {/* ==================================================== */}
      <section 
        className="seccion-mikrotik-slider text-white py-5 position-relative"
        style={{ background: productoActivo.imagenFondo, transition: 'background 0.5s ease' }}
      >
        <div className="container py-4">
          <div className={`row align-items-center contenedor-fade ${animando ? 'fade-out' : 'fade-in'}`}>
            
            {/* LADO IZQUIERDO: IMAGEN DEL PRODUCTO */}
            <div className="col-md-6 text-center mb-4 mb-md-0">
              <img 
                src={productoActivo.imagenProducto} 
                alt={productoActivo.nombre} 
                className="img-fluid img-producto-slider"
              />
            </div>

            {/* LADO DERECHO: DETALLES Y SPECS */}
            <div className="col-md-6">
              <h2 className="fw-bold display-5 mb-3">{productoActivo.nombre}</h2>
              <p className="text-light-muted fs-5 mb-4">{productoActivo.descripcion}</p>
              
              {/* Lista de Especificaciones */}
              <ul className="list-unstyled mb-5">
                {productoActivo.specs.map((spec, index) => (
                  <li key={index} className="d-flex align-items-center mb-2 fs-6">
                    <span className="icono-check-azul me-3 fw-bold fs-5">✓</span>
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* PARTE INFERIOR: MENÚ DE PESTAÑAS (TABS) */}
          {/* PARTE INFERIOR: MENÚ DE PESTAÑAS (TABS) */}
<div className="row mt-4">
  <div className="col-12 d-flex justify-content-center align-items-center flex-wrap gap-3 selector-tabs">
    
    {/* Aquí se recorren tus pestañas normales (Cisco, Mikrotik, Fortinet) */}
    {PRODUCTOS_DATA.map((prod) => (
      <button
        key={prod.id}
        onClick={() => cambiarProducto(prod)}
        className={`btn-tab-mikrotik ${productoActivo.id === prod.id ? 'active' : ''}`}
      >
        {prod.nombre}
      </button>
    ))}

    {/* ESTE ES EL NUEVO ENLACE: Va fuera del .map para que no se repita */}
    <a
      href="https://wa.me/51991863749"
      target="_blank"
      rel="noopener noreferrer"
      className="videovigilancia-btn ms-md-2" 
      style={{ textDecoration: 'none' }}
    >
      Solicitar asesoría
    </a>

  </div>
</div>

        </div>
      </section>
      {/* ==================================================== */}


            {/*SEGUNDO CUERPO EL QUE ES ETC*/}

    <div className="cuerpo-informacion-gris py-5">
    <div className="container">
    <div className="row align-items-center reveal reveal-right">
      
      {/* Columna Izquierda: Ocupa 5 espacios */}
      <div className="col-md-5 mb-4 mb-md-0">
        <h2 className="titulo-equipamiento display-6">
           Conectividad de alta velocidad<br />
          <span className="texto-resaltado-azul">y redes corporativas seguras</span>
    </h2>
    </div>

    {/* Columna Derecha: Ocupa 7 espacios */}
    <div className="col-md-7">
    <p className="descripcion-networking">
     Diseño e implementación de infraestructuras de red robustas (VLANs, enrutamiento y conmutación) optimizadas para evitar cuellos de botella.
    </p>
    </div>

    </div>
    </div>
    </div>


        {/*TERCERA PARTE DEL CUERPO*/}
<div className="seccion-explicacion-networing">
  <div className="container-fluid px-0">
    <div className="bloque-operaciones-networking reveal reveal-left">

      {/* Imagen como fondo lateral */}
      <div className="bloque-operaciones-networking2"></div>

      {/* Texto */}
      <div className="bloque-operaciones-equipamiento2">
        <h2 className="fw-bold mb-4 display-6 titulo-operaciones">
          Soluciones avanzadas de networking que impulsan el <span className="texto-resaltado-azul">crecimiento de tu empresa</span>
        </h2>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            Configuración de enlaces de alta disponibilidad y balanceo de carga para asegurar que tu empresa nunca se quede sin conexión.
          </p>
        </div>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            Seguridad perimetral y optimización de tráfico (QoS) para priorizar los servicios críticos de tu negocio de forma automática.
          </p>
        </div>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            Cableado estructurado y soluciones de conectividad que garantizan un rendimiento óptimo y escalabilidad para el crecimiento futuro de tu empresa.
          </p>
        </div>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            Seguridad perimetral y optimización de tráfico (QoS) para priorizar los servicios críticos de tu negocio de forma automática.
          </p>
        </div>
      </div>

    </div>
  </div>
</div>  


    </>
  );
}