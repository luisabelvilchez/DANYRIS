"use client";
import { useEffect } from "react";
export default function CloudComputingPage() {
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
      {
        threshold: 0.2,
      }
    );

    elementos.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
        
      {/* Sección del Banner Superior */}
      <div className="background-services py-5 text-white text-center">
        <div className="overlay"></div>
        <div className="first-section">
          <h1 className="primary-services">Cloud Computing</h1>
        </div>
      </div>

    {/*SECCION_DEL_CONTENIDO_PRINCIPAL-GLOBAL*/}
    {/* 1. Sacamos el banner parallax para que sea independiente y ocupe todo el ancho */}
    <div className="banner-parallax d-flex align-items-center justify-content-center text-center text-white">
    <div className="overlay-parallax"></div>

    <div className="container position-relative z-1 reveal reveal-down">
    <h1 className="display-3 fw-bold mb-2">
      Servicios de Cloud Computing a tu Medida
    </h1>
    <h2 className="display-5 fw-semibold mb-4">
      Impulsa tu negocio con AWS, Azure y Google Cloud
    </h2>
    <p className="fs-6 text-white-50">
      Infraestructura moderna, escalable y segura para el mercado peruano.
    </p>
    <a 
    href="https://wa.me/51991863749" target="_blank" rel="noopener noreferrer" className="videovigilancia-btn"
    >
      Solicitar asesoría
    </a>
    </div>
    </div>

    {/*SEGUNDO CUERPO EL QUE ES ETC*/}

    <div className="cuerpo-informacion-blanco py-5">
    <div className="container">
    <div className="row align-items-center reveal reveal-right">
      
      {/* Columna Izquierda: Ocupa 5 espacios */}
      <div className="col-md-5 mb-4 mb-md-0">
        <h2 className="titulo-migracion display-6">
          Migración, Soporte y <br />
          <span className="texto-resaltado-azul">Optimización en la Nube</span>
    </h2>
    </div>

    {/* Columna Derecha: Ocupa 7 espacios */}
    <div className="col-md-7">
    <p className="descripcion-arquitectura">
    Diseñamos la arquitectura perfecta en Azure, AWS y Google Cloud para tu infraestructura TI.
    </p>
    </div>

    </div>
    </div>
    </div>

    {/*TERCERA PARTE DEL CUERPO*/}
<div className="seccion-explicacion-cloud">
  <div className="container-fluid px-0">
    <div className="bloque-operaciones-cloud reveal reveal-left">

      {/* Imagen como fondo lateral */}
      <div className="bloque-operaciones-imagen"></div>

      {/* Texto */}
      <div className="bloque-operaciones-texto">
        <h2 className="fw-bold mb-4 display-6 titulo-operaciones">
          Optimización operativa a través del ecosistema <span className="texto-resaltado-azul">Cloud</span>
        </h2>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            Sin límites físicos: Ya no dependes de comprar discos duros o servidores si tu negocio crece.
          </p>
        </div>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            Flexibilidad a la medida: Eliges IaaS si necesitas máxima personalización de infraestructura, PaaS si buscas velocidad para crear software, o SaaS si requieres soluciones inmediatas y sin configuraciones.
          </p>
        </div>
      </div>

    </div>
  </div>
</div>





















    </>
  );
}