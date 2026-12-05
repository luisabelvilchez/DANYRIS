"use client"
import {useEffect} from 'react';
export default function consultoriapage(){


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
          <h1 className="primary-services">CONSULTORIA SAP B1</h1>
        </div>
        </div>

{/* Sección central SAP B1 */}
    <section className="sapb1-section">
      <div className="sapb1-container reveal">

        <div className="sapb1-card">
          <div className="sapb1-image">
            <img
              src="/img/servicios/CONSULTORIASEVICE.webp"
              alt="Consultoría SAP Business One"
            />
          </div>

          <div className="sapb1-content">
            <span className="sapb1-label">Consultoría de software y SAP B1 for Hana</span>

            <h2>Consultoría especializada de SAP B1 for Hana</h2>

            <p>
              Asesoría especializada para optimizar tu información empresarial.
            </p>

            <div className="sapb1-points">
              <div>
                <span>✓</span>
                <p>Elaboración de reportes para SAP B1 (Hana o SQL Server)</p>
              </div>

              <div>
                <span>✓</span>
                <p>Consultoría para SAP B1 (Hana o SQL Server)</p>
              </div>

              <div>
                <span>✓</span>
                <p>Acompañamiento y soporte especializado</p>
              </div>
              <a 
                href="https://wa.me/51991863749" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="videovigilancia-btn"
                style={{ 
                  display: 'block', 
                  maxWidth: '250px', 
                  margin: '25px auto 0 auto', 
                  textAlign: 'center',
                  textDecoration: 'none'
                }}
              >
                Solicitar asesoría
              </a>
            </div>
          </div>
        </div>

        <div className="sapb1-mini-cards">
          <div className="sapb1-mini-card">
            <h3>Consultoría</h3>
            <p>Asesoría especializada en administración y optimización de bases de datos.</p>
          </div>

          <div className="sapb1-mini-card">
            <h3>Capacitación</h3>
            <p>Entrenamiento en SQL Server y buenas prácticas de gestión de datos.</p>
          </div>

          <div className="sapb1-mini-card">
            <h3>Soporte</h3>
            <p>Asistencia técnica para resolver incidencias y mejorar el rendimiento de tus sistemas.</p>
          </div>
          
        </div>
      </div>
    </section>


        
        </>
    );
}