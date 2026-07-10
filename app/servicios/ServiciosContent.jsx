'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Contactenos from '@/app/contactenos/page';
export default function ServiciosContent() {
  const searchParams = useSearchParams();
  useEffect(() => {
    const section = searchParams.get('section');
    if (section) {
      const target = document.getElementById(section);
      if (target) {
        // Espera un poco si los elementos aún se están cargando
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
      }
    }
  }, [searchParams]);
  useEffect(() => {
    const bootstrap = require('bootstrap/dist/js/bootstrap.bundle.min.js');

    const section = searchParams.get('section');
    if (section) {
      const sectionMap = {
        cloud: 'collapse1',
        networking: 'collapse2',
        equipamiento: 'collapse3',
        licencias: 'collapse4',
        helpdesk: 'collapse5',
        web: 'collapse6',
        consultoria: 'collapse7',
      };

      const collapseId = sectionMap[section];
      if (collapseId) {
        const collapseElement = document.getElementById(collapseId);
        if (collapseElement) {
          const collapse = new bootstrap.Collapse(collapseElement, {
            toggle: true,
          });
          collapse.show();
        }
      }
    }
  }, [searchParams]);

  return (
    <>
      <div className="background-services py-5 text-white text-center">
        <div className="overlay"></div>
        <div className="first-section">
          <h1 className="primary-services">Equipamiento</h1>
          <div className="container"></div>
        </div>
      </div>

      <div className="container">
        <h2 className="hola">Nosotros resolvemos problemas reales</h2>
      </div>

      <div className="container-servicios" id="accordionServicios">
        <div className="card" id="equipamiento">
          <div className="card-body2 card-body" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3" aria-expanded="false" >
            <h5 className="card-title">Equipamiento</h5>
            <p className="card-text">Suministro de equipos tecnológicos de calidad.</p>
            <i className="bi bi-caret-down-fill"></i>
            <div className="collapse" id="collapse3" data-bs-parent="#accordionServicios">
              <div className="card card-body2 card-body">
                <li className="list-item-servicio">PCs</li>
                <li className="list-item-servicio">Workstation</li>
                <li className="list-item-servicio">Impresoras y Escáneres</li>
                <li className="list-item-servicio">Proyectores</li>
                <li className="list-item-servicio">Pizarras Interactivas</li>
                <li className="list-item-servicio">Suministros</li>
                <li className="list-item-servicio">Puntos de Venta</li>
                <li className="list-item-servicio">Otros periféricos</li>
              </div>
            </div>
          </div>
        </div>

      
      </div>
    </>
  );


}
