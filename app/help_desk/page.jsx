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
          <h1 className="primary-services">Help Desk</h1>
        </div>
        </div>
        
        {/*SECCION_DEL_CONTENIDO_PRINCIPAL-GLOBAL*/}
        {/* 1. Sacamos el banner parallax para que sea independiente y ocupe todo el ancho */}
        <div className="banner-help-desk d-flex align-items-center justify-content-center text-center text-white">
        <div className="overlay-parahelp"></div>

        <div className="container position-relative z-1 reveal reveal-down">
        <h1 className="display-3 fw-bold mb-2">
        Servicios de Help Desk
        </h1>
        <h2 className="display-5 fw-semibold mb-4">
        Soporte técnico especializado para resolver tus dudas y problemas
        </h2>
        <p className="fs-6 text-white-50">
        Garantiza el cumplimiento normativo, la continuidad de tu negocio y el acceso a actualizaciones críticas de seguridad mediante licencias oficiales de las marcas líderes del mercado.
        </p>
              <a 
              href="https://wa.me/51991863749" target="_blank" rel="noopener noreferrer" className="videovigilancia-btn"
              >
                Solicitar asesoría
              </a>
        </div>
        </div>
        

        {/*SEGUNDO CUERPO EL QUE ES ETC*/}
<div className="cuerpo-informacion-blancoo py-5">
  <div className="container">
    
    {/* Fila del título extendido a lo ancho */}
    <div className="row reveal reveal-right mb-5">
      
      {/* Ocupa los 12 espacios para que no se vea apretado en una columna pequeña */}
      <div className="col-12">
        <h2 className="titulo-help-desk display-6">
          Resolución de incidencias y mantenimiento <span className="texto-resaltado-negroo">continuo.</span>
        </h2>
      </div>

    </div>



    {/* --- NUEVA SECCIÓN: ICONOS EN CÍRCULO PARA SERVICIOS --- */}
    <div className="row g-4 justify-content-center text-center mt-5 reveal reveal-up">
      
      {/* Servicio 1 */}
      <div className="col-6 col-md-3 col-servicio-item">
        <div className="d-flex flex-column align-items-center">
          <div className="circulo-icono-servicio d-flex align-items-center justify-content-center mb-3">
            <span className="icono-emoji">🚀</span> {/* Puedes cambiar los emojis por tus propios SVGs o iconos */}
          </div>
          <h5 className="fw-bold fs-6 text-dark mb-2">Despliegue Rápido</h5>
          <p className="text-muted small px-1 px-lg-3">
            Mesa de ayuda de forma presencial y/o remota para resolver incidencias de manera ágil y eficiente.
          </p>
        </div>
      </div>

      {/* Servicio 2 */}
      <div className="col-6 col-md-3 col-servicio-item">
        <div className="d-flex flex-column align-items-center">
          <div className="circulo-icono-servicio d-flex align-items-center justify-content-center mb-3">
            <span className="icono-emoji">🏆</span>
          </div>
          <h5 className="fw-bold fs-6 text-dark mb-2">inventario detallado</h5>
          <p className="text-muted small px-1 px-lg-3">
            Equipos de computo, manejo de stock, licencias de software y periféricos, todo bajo control y registro.
          </p>
        </div>
      </div>

      {/* Servicio 3 */}
      <div className="col-6 col-md-3 col-servicio-item">
        <div className="d-flex flex-column align-items-center">
          <div className="circulo-icono-servicio d-flex align-items-center justify-content-center mb-3">
            <span className="icono-emoji">👥</span>
          </div>
          <h5 className="fw-bold fs-6 text-dark mb-2">Soporte Técnico</h5>
          <p className="text-muted small px-1 px-lg-3">
            Especialistas listos para resolver cualquier problema técnico.
          </p>
        </div>
      </div>

      {/* Servicio 4 */}
      <div className="col-6 col-md-3 col-servicio-item">
        <div className="d-flex flex-column align-items-center">
          <div className="circulo-icono-servicio d-flex align-items-center justify-content-center mb-3">
            <span className="icono-emoji">🛡️</span>
          </div>
          <h5 className="fw-bold fs-6 text-dark mb-2">Infraestructura Segura</h5>
          <p className="text-muted small px-1 px-lg-3">
            Mantenimiento preventivo que protege tus datos empresariales.
          </p>
        </div>
      </div>

      {/* Servicio 5 */}
      <div className="col-6 col-md-3 col-servicio-item">
        <div className="d-flex flex-column align-items-center">
          <div className="circulo-icono-servicio d-flex align-items-center justify-content-center mb-3">
            <span className="icono-emoji">👨‍💻​</span>
          </div>
          <h5 className="fw-bold fs-6 text-dark mb-2">Outsourcing</h5>
          <p className="text-muted small px-1 px-lg-3">
            Planes dintegrales de Outsourcing de soporte TI, con personal calificado y certificado para tu empresa.
          </p>
        </div>
      </div>



    </div>

  </div>
</div>

        
        </>
    );
}