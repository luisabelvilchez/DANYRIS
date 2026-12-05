import React from 'react';

// Next.js revalidará la caché una vez al día (86400 segundos) para no agotar tu plan de Mediastack
export const revalidate = 86400;

async function getTechNews() {
  const apiKey = 'a6bb0805dacef767d1db0aa8e6709c48'; // <-- Coloca aquí tu clave de Mediastack
  const url = `http://api.mediastack.com/v1/news?access_key=${apiKey}&categories=technology&languages=es&limit=6`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Error al conectar con la API');
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error("Error al obtener noticias:", error);
    return [];
  }
}

export default async function novedades() {
  const noticias = await getTechNews();

  return (
    <>
      {/* Tu Banner Superior Original */}
      <section className="about-background py-5 text-white text-center">
        <div className="overlay"></div> {/* <- Capa oscura */}
        <div className="first-section">
          <h1 className="primary-services">Novedades Tecnológicas</h1>
          <div className="container"></div>
        </div>
      </section>

      {/* Sección con el listado de noticias */}
      <section className="novedades-section">
        <div className="container novedades-wrapper">
          
          {noticias.length === 0 ? (
            <p className="novedades-vacio">
              Por el momento no hay novedades disponibles. Vuelve más tarde.
            </p>
          ) : (
            <div className="novedades-grid">
              {noticias.map((item, index) => {
                if (!item.title || !item.url) return null;

                // Imagen por defecto si Mediastack no entrega una
                const imagen = item.image || 'https://placehold.co/600x400/eceff1/50575e?text=Danyris+Novedades';
                
                // Recortamos la descripción para que no descuadre las tarjetas
                const descripcion = item.description 
                  ? item.description.split(" ").slice(0, 20).join(" ") + "..." 
                  : 'Haz clic en el botón para leer la noticia completa de tecnología.';

                return (
                  <article key={index} className="noticia-card">
                    <img src={imagen} alt={item.title} className="noticia-img" loading="lazy" />
                    <div className="noticia-content">
                      <span className="noticia-fuente">{item.source || 'Tecnología'}</span>
                      <h3 className="noticia-titulo">{item.title}</h3>
                      <p className="noticia-descripcion">{descripcion}</p>
                      <a 
                        href={item.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="noticia-btn"
                      >
                        Leer noticia
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

        </div>
      </section>
    </>
  );
}