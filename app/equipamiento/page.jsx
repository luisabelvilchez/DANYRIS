"use client"
import {useEffect} from 'react';
export default function equipamientopage(){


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
          <h1 className="primary-services">Equipamiento</h1>
        </div>
        </div>
        
        {/*SECCION_DEL_CONTENIDO_PRINCIPAL-GLOBAL*/}
    {/* 1. Sacamos el banner parallax para que sea independiente y ocupe todo el ancho */}
    <div className="banner-paraequipamiento d-flex align-items-center justify-content-center text-center text-white">
    <div className="overlay-paraequipa"></div>

    <div className="container position-relative z-1 reveal reveal-down">
    <h1 className="display-3 fw-bold mb-2">
      Servicios de equipamiento
    </h1>
    <h2 className="display-5 fw-semibold mb-4">
      Impulsa tu negocio con la mejor tecnologia y equipos de gran calidad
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

    <div className="cuerpo-informacion-blancor py-5">
    <div className="container">
    <div className="row align-items-center reveal reveal-right">
      
      {/* Columna Izquierda: Ocupa 5 espacios */}
      <div className="col-md-5 mb-4 mb-md-0">
        <h2 className="titulo-equipamiento display-6">
           Los mejores equipos a tu disposición<br />
          <span className="texto-resaltado-amarillo">y con garantía</span>
    </h2>
    </div>

    {/* Columna Derecha: Ocupa 7 espacios */}
    <div className="col-md-7">
    <p className="descripcion-arquitecturaequip">
     Suministramos hardware y soluciones tecnológicas de las marcas líderes del mercado. Nos encargamos de la integración, configuración y soporte especializado para asegurar el máximo rendimiento y la continuidad de tus operaciones corporativas.
    </p>
    </div>

    </div>
    </div>
    </div>
    

        {/*TERCERA PARTE DEL CUERPO*/}
<div className="seccion-explicacion-equipamiento">
  <div className="container-fluid px-0">
    <div className="bloque-operaciones-ciberseguridad reveal reveal-left">

      {/* Imagen como fondo lateral */}
      <div className="bloque-operaciones-equipamiento"></div>

      {/* Texto */}
      <div className="bloque-operaciones-equipamiento2">
        <h2 className="fw-bold mb-4 display-6 titulo-operaciones">
          Equipamiento tecnológico avanzado <span className="texto-resaltado-azul">para alta disponibilidad</span>
        </h2>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            Suministro de hardware de última generación diseñado para soportar las altas demandas operativas de tu empresa.
          </p>
        </div>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            Infraestructura TI escalable que se adapta al crecimiento continuo y a las nuevas necesidades de tu negocio.
          </p>
        </div>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            Garantía de rendimiento óptimo mediante la integración de equipos de marcas líderes en el sector corporativo.
          </p>
        </div>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            Trabajamos exclusivamente con las marcas más confiables y reconocidas a nivel global para garantizar la máxima calidad.
          </p>
        </div>
      </div>

    </div>
  </div>
</div>  
        </>
    );
}