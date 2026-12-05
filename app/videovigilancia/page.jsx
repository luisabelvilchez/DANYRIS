"use client"
import {useEffect} from 'react';
export default function videovigilanciapage(){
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
          <h1 className="primary-services">Videovigilancia</h1>
        </div>
        </div>




      {/* Sección central Videovigilancia */}
<section className="videovigilancia-hero reveal">
  <div className="videovigilancia-contenido">
    <span className="videovigilancia-etiqueta">Seguridad inteligente</span>

    <h2>
      Soluciones de <br />
      Videovigilancia
    </h2>

    <p>
      Implementamos sistemas de cámaras de seguridad para empresas, oficinas,
      almacenes y comercios, con monitoreo eficiente y mayor control de tus espacios.
    </p>

    <a  href="https://wa.me/51991863749" target="_blank" rel="noopener noreferrer" className="videovigilancia-btn">Solicitar asesoría</a>
  </div>

  <div className="videovigilancia-tarjetas">
    <div className="videovigilancia-card">
      <div className="vigilancia-icono">01</div>
      <h3>Cámaras IP</h3>
      <p>Instalación de cámaras modernas para monitoreo en alta calidad.</p>
    </div>

    <div className="videovigilancia-card">
      <div className="vigilancia-icono">02</div>
      <h3>DVR / NVR</h3>
      <p>Grabación centralizada para cámaras analógicas e IP.</p>
    </div>

    <div className="videovigilancia-card">
      <div className="vigilancia-icono">03</div>
      <h3>Monitoreo remoto</h3>
      <p>Acceso desde celular, tablet o computadora en tiempo real.</p>
    </div>

    <div className="videovigilancia-card">
      <div className="vigilancia-icono">04</div>
      <h3>Mantenimiento</h3>
      <p>Revisión, configuración y soporte para sistemas de seguridad.</p>
    </div>
  </div>
</section>
   
        
        </>
    );
}