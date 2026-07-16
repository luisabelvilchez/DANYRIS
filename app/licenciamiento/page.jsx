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
          <h1 className="primary-services">Licenciamiento</h1>
        </div>
        </div>

        {/*SECCION_DEL_CONTENIDO_PRINCIPAL-GLOBAL*/}
    {/* 1. Sacamos el banner parallax para que sea independiente y ocupe todo el ancho */}
    <div className="banner-paralicenciamiento d-flex align-items-center justify-content-center text-center text-white">
    <div className="overlay-paralicenciamiento"></div>

    <div className="container position-relative z-1 reveal reveal-down">
    <h1 className="display-3 fw-bold mb-2">
      Servicios de Licenciamiento
    </h1>
    <h2 className="display-5 fw-semibold mb-4">
     Protege y legaliza tu infraestructura con software original corporativo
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

    <div className="cuerpo-informacion-verde py-5">
    <div className="container">
    <div className="row align-items-center reveal reveal-right">
      
      {/* Columna Izquierda: Ocupa 5 espacios */}
      <div className="col-md-5 mb-4 mb-md-0">
        <h2 className="titulo-licenciamiento display-6">
           Los mejores programas a tu disposición<br />
          <span className="texto-resaltado-amarillo">y con garantía</span>
    </h2>
    </div>

    {/* Columna Derecha: Ocupa 7 espacios */}
    <div className="col-md-7">
    <p className="descripcion-licenciamiento">
     Proveemos software original y soluciones digitales de las firmas líderes del sector empresarial. Nos encargamos de la consultoría, asignación de licencias corporativas y soporte técnico especializado para asegurar la optimización de procesos y la total seguridad en tu entorno operativo.
    </p>
    </div>

    </div>
    </div>
    </div>
    
{/*TERCERA PARTE DEL CUERPO - LICENCIAMIENTO*/}
<div className="seccion-explicacion-licenciamiento2">
  <div className="container-fluid px-0">
    <div className="bloque-operaciones-licenciamiento reveal reveal-left">

      {/* Imagen como fondo lateral izquierdo */}
      <div className="bloque-operaciones-licenciamiento-img"></div>

      {/* Contenedor de Texto alineado a la derecha */}
      <div className="bloque-operaciones-licenciamiento-txt">
        <h2 className="fw-bold mb-4 display-6 titulo-operaciones">
          Licenciamiento corporativo original <span className="texto-resaltado-azul">para tu infraestructura</span>
        </h2>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
           Garantiza la continuidad del negocio implementando software 100% original, reduciendo riesgos de seguridad y brechas de datos.
          </p>
        </div>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            Optimiza la productividad con soluciones corporativas líderes como Microsoft 365, sistemas operativos y herramientas clave para tu equipo.
          </p>
        </div>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            Asesoría integral y gestión de contratos de licencias por volumen, adaptadas a la medida y al crecimiento continuo de tu empresa.
          </p>
        </div>

        <div className="d-flex align-items-start mb-4 item-punto-clave">
          <span className="icono-check-azul me-3 fw-bold fs-4">✓</span>
          <p className="fs-6 text-secondary m-0">
            Cumplimiento normativo y auditorías TI transparentes para asegurar que tu organización opere siempre bajo el marco legal correcto.
          </p>
        </div>
      </div>

    </div>
  </div>
</div>
        
        </>
    );
}