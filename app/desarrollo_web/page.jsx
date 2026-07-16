"use client"
import {useEffect} from 'react';
export default function desarrollowebpage(){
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
          <h1 className="primary-services">Desarrollo web</h1>
        </div>
        </div>

    <section className="desarrollo-web-page reveal">
      <div className="desarrollo-overlay">

        <div className="desarrollo-contenido">
          <p className="desarrollo-etiqueta">Profesional</p>

          <h1 className="desarrollo-titulo">
            Desarrollo Web <span>Corporativo</span>
          </h1>

          <p className="desarrollo-descripcion">
            Diseñamos páginas web modernas, rápidas y adaptadas a las necesidades de tu empresa.
          </p>
              

          <div className="desarrollo-tarjetas">
            <div className="desarrollo-card">
              <h3>Diseño Web</h3>
              <p>Páginas modernas, responsivas y visualmente atractivas.</p>
            </div>

            <div className="desarrollo-card">
              <h3>SEO</h3>
              <p>Optimización inicial para mejorar tu presencia en buscadores.</p>
            </div>

            <div className="desarrollo-card">
              <h3>Web Corporativa</h3>
              <p>Sitios profesionales para presentar tu empresa y servicios.</p>
            </div>

            <div className="desarrollo-card">
              <h3>Hosting y Dominio</h3>
              <p>Registro de dominio, alojamiento profesional, mantenimiento y soporte de tu pagina web.</p>
            </div>
          </div>
          
              {/* Contenedor para centrar el botón perfectamente debajo de las tarjetas */}
            <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
              <a
                href="https://wa.me/51991863749"
                target="_blank"
                rel="noopener noreferrer"
                className="videovigilancia-btn"
                style={{
                  display: 'inline-block',
                  width: 'auto',
                  minWidth: '240px',
                  textAlign: 'center',
                  textDecoration: 'none'
                }}
              >
                Solicitar asesoría
              </a>
            </div>
        </div>

      </div>
    </section>
        </>
    );
}