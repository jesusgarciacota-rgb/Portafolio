/*
╔══════════════════════════════════════════════════════════════════════════════╗
║  PORTAFOLIO DE EVIDENCIAS — Lógica Principal                                ║
║  Este archivo genera dinámicamente todo el contenido del portafolio          ║
║  leyendo los datos desde actividades.js (variable PORTAFOLIO_DATA).          ║
║  No es necesario modificar este archivo para agregar contenido.              ║
╚══════════════════════════════════════════════════════════════════════════════╝
*/

(function () {
    'use strict';

    const STORAGE_KEY = 'portafolio_tab_activa';
    let imagenesLightbox = [];
    let indiceLightbox = 0;

    /* ── INICIALIZACIÓN ── */
    function init() {
        if (typeof PORTAFOLIO_DATA === 'undefined') {
            console.error('No se encontró PORTAFOLIO_DATA. Verifica que actividades.js esté cargado.');
            return;
        }
        renderPortada();
        renderTabs();
        renderPresentacion();
        renderActividades();
        renderFooter();
        restaurarTab();
        configurarEventosGlobales();
    }

    /* ── PORTADA ── */
    function renderPortada() {
        const d = PORTAFOLIO_DATA.portada;
        const hero = document.getElementById('portada');
        if (!hero) return;

        hero.innerHTML = `
            <div class="portada-contenido">
                <div class="portada-decorador">✦ ✦ ✦</div>
                <h1>${escapeHTML(d.titulo)}</h1>
                <p class="portada-nombre">${escapeHTML(d.nombre)}</p>
                <p class="portada-grupo">Grupo ${escapeHTML(d.grupo)}</p>
                <p class="portada-frase">"${escapeHTML(d.frase)}"</p>
                <button class="portada-btn" onclick="document.getElementById('seccion-tabs').scrollIntoView({behavior:'smooth'})">
                    Explorar Portafolio
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
                    </svg>
                </button>
            </div>
        `;
    }

    /* ── TABS DE NAVEGACIÓN ── */
    function renderTabs() {
        const contenedor = document.getElementById('tabs-contenedor');
        if (!contenedor) return;

        const tabs = [{ id: 'presentacion', titulo: PORTAFOLIO_DATA.presentacion.titulo }];
        PORTAFOLIO_DATA.actividades.forEach(function (act) {
            tabs.push({ id: act.id, titulo: act.titulo });
        });

        contenedor.innerHTML = '';
        tabs.forEach(function (tab) {
            const btn = document.createElement('button');
            btn.className = 'tab-btn';
            btn.setAttribute('data-tab', tab.id);
            btn.textContent = tab.titulo;
            btn.addEventListener('click', function () {
                switchTab(tab.id);
            });
            contenedor.appendChild(btn);
        });
    }

    /* ── PRESENTACIÓN PERSONAL ── */
    function renderPresentacion() {
        const panel = document.getElementById('panel-presentacion');
        if (!panel) return;

        const p = PORTAFOLIO_DATA.presentacion;
        const semblanzaHTML = p.semblanza.split('\n').filter(function (linea) {
            return linea.trim() !== '';
        }).map(function (linea) {
            return '<p>' + escapeHTML(linea) + '</p>';
        }).join('');

        panel.innerHTML = `
            <div class="presentacion">
                <div class="presentacion-foto-contenedor">
                    <img
                        class="presentacion-foto"
                        src="${escapeAttr(p.foto)}"
                        alt="Fotografía de ${escapeAttr(PORTAFOLIO_DATA.portada.nombre)}"
                        onerror="this.onerror=null;this.src='';this.parentElement.innerHTML='<div class=img-error>No se encontró la fotografía</div>'"
                    />
                </div>
                <div class="presentacion-info">
                    <h2 class="presentacion-titulo">${escapeHTML(p.titulo)}</h2>
                    <p class="presentacion-subtitulo">${escapeHTML(PORTAFOLIO_DATA.portada.nombre)} · Grupo ${escapeHTML(PORTAFOLIO_DATA.portada.grupo)}</p>
                    <div class="presentacion-semblanza">${semblanzaHTML}</div>
                </div>
            </div>
        `;
    }

    /* ── ACTIVIDADES ── */
    function renderActividades() {
        const contenedor = document.getElementById('paneles-actividades');
        if (!contenedor) return;

        contenedor.innerHTML = '';

        PORTAFOLIO_DATA.actividades.forEach(function (act) {
            const panel = document.createElement('div');
            panel.className = 'tab-panel';
            panel.id = 'panel-' + act.id;

            const descripcionHTML = act.descripcion.split('\n').filter(function (linea) {
                return linea.trim() !== '';
            }).map(function (linea) {
                return '<p>' + escapeHTML(linea) + '</p>';
            }).join('');

            var badgeHTML = '';
            var galeriaHTML = '';

            if (act.imagenes && act.imagenes.length > 0) {
                badgeHTML = `
                    <div class="actividad-badge">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/>
                        </svg>
                        ${act.imagenes.length} evidencia${act.imagenes.length !== 1 ? 's' : ''} fotográfica${act.imagenes.length !== 1 ? 's' : ''}
                    </div>
                `;

                var itemsHTML = act.imagenes.map(function (ruta, index) {
                    var nombreArchivo = ruta.split('/').pop();
                    var delay = (index * 0.1).toFixed(1);
                    return '<div class="galeria-item" style="animation-delay: ' + delay + 's" onclick="abrirLightbox(\'' + act.id + '\', ' + index + ')">' +
                        '<img src="' + escapeAttr(ruta) + '" alt="' + escapeAttr(act.titulo) + ' — ' + escapeAttr(nombreArchivo) + '" loading="lazy" onerror="this.onerror=null;this.parentElement.innerHTML=\'<div class=img-error>Imagen no disponible:<br>' + escapeHTML(nombreArchivo) + '</div>\'">' +
                        '<div class="galeria-item-overlay"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/></svg></div>' +
                        '</div>';
                }).join('');

                galeriaHTML = '<div class="galeria">' + itemsHTML + '</div>';
            } else {
                galeriaHTML = '<div class="mensaje-sin-fotos"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"/></svg><p>No hay evidencias fotográficas disponibles para esta actividad.</p></div>';
            }

            panel.innerHTML = '<div class="actividad-header">' +
                '<h2 class="actividad-titulo">' + escapeHTML(act.titulo) + '</h2>' +
                badgeHTML +
                '<div class="actividad-descripcion">' + descripcionHTML + '</div>' +
                '</div>' +
                galeriaHTML;

            contenedor.appendChild(panel);
        });
    }

    /* ── CAMBIAR TAB ── */
    function switchTab(id) {
        document.querySelectorAll('.tab-btn').forEach(function (btn) {
            btn.classList.toggle('activa', btn.getAttribute('data-tab') === id);
        });

        document.querySelectorAll('.tab-panel').forEach(function (panel) {
            panel.classList.remove('activo');
        });

        var panelActivo;
        if (id === 'presentacion') {
            panelActivo = document.getElementById('panel-presentacion');
        } else {
            panelActivo = document.getElementById('panel-' + id);
        }

        if (panelActivo) {
            panelActivo.classList.add('activo');
            panelActivo.style.animation = 'none';
            panelActivo.offsetHeight;
            panelActivo.style.animation = '';

            var items = panelActivo.querySelectorAll('.galeria-item');
            items.forEach(function (item, i) {
                item.style.animation = 'none';
                item.offsetHeight;
                item.style.animation = '';
                item.style.animationDelay = (i * 0.1).toFixed(1) + 's';
            });
        }

        try {
            localStorage.setItem(STORAGE_KEY, id);
        } catch (e) {
            // localStorage no disponible
        }
    }

    /* ── RESTAURAR ÚLTIMA TAB ── */
    function restaurarTab() {
        var tabGuardada = null;
        try {
            tabGuardada = localStorage.getItem(STORAGE_KEY);
        } catch (e) {
            // localStorage no disponible
        }

        if (tabGuardada) {
            var existe = tabGuardada === 'presentacion' ||
                PORTAFOLIO_DATA.actividades.some(function (a) { return a.id === tabGuardada; });
            if (existe) {
                switchTab(tabGuardada);
                return;
            }
        }
        switchTab('presentacion');
    }

    /* ── LIGHTBOX ── */
    window.abrirLightbox = function (actividadId, indice) {
        var actividad = PORTAFOLIO_DATA.actividades.find(function (a) { return a.id === actividadId; });
        if (!actividad || !actividad.imagenes || actividad.imagenes.length === 0) return;

        imagenesLightbox = actividad.imagenes;
        indiceLightbox = indice;

        mostrarImagenLightbox();
        document.getElementById('lightbox').classList.add('abierto');
        document.body.style.overflow = 'hidden';
    };

    function mostrarImagenLightbox() {
        var img = document.getElementById('lightbox-img');
        var contador = document.getElementById('lightbox-contador');
        img.src = imagenesLightbox[indiceLightbox];
        img.alt = 'Imagen ' + (indiceLightbox + 1) + ' de ' + imagenesLightbox.length;
        contador.textContent = (indiceLightbox + 1) + ' / ' + imagenesLightbox.length;
    }

    window.cerrarLightbox = function () {
        document.getElementById('lightbox').classList.remove('abierto');
        document.body.style.overflow = '';
    };

    window.navegarLightbox = function (direccion) {
        indiceLightbox += direccion;
        if (indiceLightbox < 0) indiceLightbox = imagenesLightbox.length - 1;
        if (indiceLightbox >= imagenesLightbox.length) indiceLightbox = 0;

        var img = document.getElementById('lightbox-img');
        img.style.animation = 'none';
        img.offsetHeight;
        img.style.animation = 'zoomIn 0.3s ease';
        mostrarImagenLightbox();
    };

    /* ── FOOTER ── */
    function renderFooter() {
        var footer = document.getElementById('footer');
        if (!footer) return;

        var anio = new Date().getFullYear();
        var materiaHTML = '';
        if (PORTAFOLIO_DATA.portada.materia) {
            materiaHTML = '<p class="footer-materia">' + escapeHTML(PORTAFOLIO_DATA.portada.materia) + '</p>';
        }
        footer.innerHTML = `
            <p class="footer-nombre">${escapeHTML(PORTAFOLIO_DATA.portada.nombre)}</p>
            <p class="footer-info">Grupo ${escapeHTML(PORTAFOLIO_DATA.portada.grupo)}</p>
            ${materiaHTML}
            <p class="footer-titulo">${escapeHTML(PORTAFOLIO_DATA.portada.titulo)} · ${anio}</p>
        `;
    }

    /* ── EVENTOS GLOBALES ── */
    function configurarEventosGlobales() {
        document.addEventListener('keydown', function (e) {
            var lb = document.getElementById('lightbox');
            if (!lb || !lb.classList.contains('abierto')) return;

            if (e.key === 'Escape') cerrarLightbox();
            if (e.key === 'ArrowLeft') navegarLightbox(-1);
            if (e.key === 'ArrowRight') navegarLightbox(1);
        });

        var lb = document.getElementById('lightbox');
        if (lb) {
            lb.addEventListener('click', function (e) {
                if (e.target === lb) cerrarLightbox();
            });
        }
    }

    /* ── UTILIDADES ── */
    function escapeHTML(texto) {
        var div = document.createElement('div');
        div.appendChild(document.createTextNode(texto));
        return div.innerHTML;
    }

    function escapeAttr(texto) {
        return texto.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    /* ── ARRANQUE ── */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
