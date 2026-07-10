'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
// 1. IMPORTAMOS LINK DE NEXT.JS
import Link from 'next/link';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav className={`navbar header navbar-expand-lg ${scrolled ? 'navbar-scrolled' : 'navbar-transparent'}`}>
      <div className="container-fluid">
        <div className="absolute left-0 lg:static">
          {/* Cambiado a Link para el Home */}
          <Link className="navbar-brand mx-auto lg:mx-0 flex justify-center" href="/">
            <img src="/img/Logo_DANYRIS-Color-Horizontal-1024x212-1.png" alt="Logo Danyris" height="60" />
          </Link>
        </div>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarSupportedContent"
          aria-expanded={isOpen ? 'true' : 'false'}
          aria-label="Toggle navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''} w-full bg-[#0d114f] mt-2 lg:mt-0`} id="navbarSupportedContent">
          <ul className="navbar-nav w-full flex flex-col gap-2 text-white text-start px-4 py-2 lg:flex-row lg:items-center lg:justify-end lg:gap-4">
            <li className="nav-item">
              <Link className={`nav-link font-custom ${pathname === '/' ? 'active-link' : ''}`} href="/">Inicio</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link font-custom ${pathname === '/nosotros' ? 'active-link' : ''}`} href="/nosotros">Nosotros</Link>
            </li>
            
            <li ref={dropdownRef} className={`nav-item dropdown${dropdownOpen ? ' show' : ''}`}>
              <a
                className={`nav-link dropdown-toggle font-custom custom ${pathname.startsWith('/servicios') || pathname === '/cloud_computing' || pathname === '/networking' || pathname === '/ciberseguridad' || pathname === '/equipamiento' ? 'active-link' : ''}`}
                href="#"
                role="button"
                aria-expanded={dropdownOpen ? 'true' : 'false'}
                onClick={(e) => {
                  e.preventDefault();
                  setDropdownOpen(!dropdownOpen);
                }}
              >
                Nuestras Soluciones
              </a>
              
              <ul className={`dropdown-menu${dropdownOpen ? ' show' : ''}`}>
                {/* 2. ENLACES CORREGIDOS A SUS PROPIAS CARPETAS USANDO <Link> */}
                <li><Link className="dropdown-item" href="/equipamiento" onClick={() => setDropdownOpen(false)}>Equipamiento</Link></li>
                <li><Link className="dropdown-item" href="/cloud_computing" onClick={() => setDropdownOpen(false)}>Cloud Computing</Link></li>
                <li><Link className="dropdown-item" href="/networking" onClick={() => setDropdownOpen(false)}>Networking</Link></li>
                <li><Link className="dropdown-item" href="/licenciamiento" onClick={() => setDropdownOpen(false)}>Licenciamiento</Link></li>
                <li><Link className="dropdown-item" href="/desarrollo_web" onClick={() => setDropdownOpen(false)}>Desarrollo Web</Link></li>
                <li><Link className="dropdown-item" href="/help_desk" onClick={() => setDropdownOpen(false)}>Help Desk</Link></li>
                <li><Link className="dropdown-item" href="/consultoria" onClick={() => setDropdownOpen(false)}>Consultoría</Link></li>
                <li><Link className="dropdown-item" href="/videovigilancia" onClick={() => setDropdownOpen(false)}>Videovigilancia</Link></li>
                <li><Link className="dropdown-item" href="/ciberseguridad" onClick={() => setDropdownOpen(false)}>Ciberseguridad</Link></li>
              </ul>
            </li>
            
            <li className="nav-item">
              <Link className={`nav-link font-custom ${pathname === '/contactenos' ? 'active-link' : ''}`} href="/contactenos">Contáctenos</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link font-custom ${pathname === '/novedades' ? 'active-link' : ''}`} href="/novedades">Novedades</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
