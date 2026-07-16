"use client";
import { useEffect } from 'react';
export default function ciberseguridadPage() {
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
    return(
    <>
          {/* Sección del Banner Superior */}
      <div className="background-services py-5 text-white text-center">
        <div className="overlay"></div>
        <div className="first-section">
          <h1 className="primary-services">Ciberseguridad</h1>
        </div>
      </div>
    
        {/*SECCION_DEL_CONTENIDO_PRINCIPAL-GLOBAL*/}
    {/* 1. Sacamos el banner parallax para que sea independiente y ocupe todo el ancho */}
    <div className="banner-paraciber d-flex align-items-center justify-content-center text-center text-white">
    <div className="overlay-paraciber"></div>

    <div className="container position-relative z-1 reveal reveal-down">
    <h1 className="display-3 fw-bold mb-2">
      Servicios de Ciberseguridad
    </h1>
    <h2 className="display-5 fw-semibold mb-4">
      Impulsa tu negocio con la seguridad de la información y la protección de datos
    </h2>
    <p className="fs-6 text-white-50">
      Infraestructura segura, escalable y segura para el mercado peruano.
    </p>
    <a 
    href="https://wa.me/51991863749" target="_blank" rel="noopener noreferrer" className="videovigilancia-btn"
    >
      Solicitar asesoría
    </a>
    </div>
    </div>
    
        {/*SEGUNDO CUERPO EL QUE ES ETC*/}

    <div className="cuerpo-informacion-negro py-5">
    <div className="container">
    <div className="row align-items-center reveal reveal-right">
      
      {/* Columna Izquierda: Ocupa 5 espacios */}
      <div className="col-md-5 mb-4 mb-md-0">
        <h2 className="titulo-migracion display-6">
           soporte constante y <br />
          <span className="texto-resaltado-azul">Seguridad Garantizada</span>
    </h2>
    </div>

    {/* Columna Derecha: Ocupa 7 espacios */}
    <div className="col-md-7">
    <p className="descripcion-arquitectura">
     Protegemos tu infraestructura TI con soluciones avanzadas de ciberseguridad: prevención de ataques, monitoreo constante y respuesta inmediata ante incidentes.
    </p>
    </div>

    </div>
    </div>
    </div>
    

    {/*TERCERA PARTE DEL CUERPO*/}
<div className="seccion-explicacion-ciberseguridad1">
  <div className="container-fluid px-0">
    <div className="bloque-operaciones-ciberseguridad reveal reveal-left">

      {/* Imagen como fondo lateral */}
      <div className="bloque-operaciones-cibersegurida3"></div>

      {/* Texto */}
      <div className="bloque-operaciones-texto">
        <h2 className="fw-bold mb-4 display-6 titulo-operaciones">
          Protección continua contra amenazas digitales <span className="texto-resaltado-azul">con monitoreo 24/7</span>
        </h2>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            Minimiza riesgos y garantiza la continuidad de tus operaciones ante incidentes o ataques.
          </p>
        </div>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            Fortalece la reputación de tu empresa ofreciendo un entorno digital seguro y confiable
          </p>
        </div>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            desarrollo de planes de contingencia y recuperación ante desastres para proteger tus datos críticos.
          </p>
        </div>
      </div>

    </div>
  </div>
</div>





    
    </>
);
}