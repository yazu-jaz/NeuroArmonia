/* =====================================================================
   PLAYLISTS DE NEUROARMONÍA — ARCHIVO PARA EDITAR
   ---------------------------------------------------------------------
   Para cambiar las canciones solo modifica la lista PLAYLISTS de abajo.
   No necesitas tocar index.html, style.css ni script.js.

   CÓMO AGREGAR UNA CANCIÓN
   Dentro de "canciones" de la categoría que quieras, añade una línea:
     { titulo: "Nombre", artista: "Artista", bpm: 60, nota: "Por qué ayuda", url: "https://..." },

   - titulo y artista son obligatorios.
   - bpm, nota y url son opcionales (puedes borrarlos).
   - Si dejas url vacía, el botón abre una búsqueda en YouTube con
     el título y el artista.
   - Puedes pegar un enlace de Spotify, YouTube, Apple Music, etc.
   - Puedes verificar el BPM real subiendo la canción al analizador.

   CÓMO AGREGAR UNA CATEGORÍA
   Copia un bloque completo { id: ..., nombre: ..., ... } y cambia sus datos.
   El "id" debe ser único y sin espacios.
   ===================================================================== */

const PLAYLISTS = [
  {
    id: "ansiedad",
    nombre: "Para la ansiedad",
    descripcion: "Pistas lentas y sin sobresaltos para momentos de tensión. Acompáñalas con respiración pausada.",
    canciones: [
      { titulo: "Weightless", artista: "Marconi Union", bpm: 60, nota: "Tempo muy cercano al pulso en reposo.", url: "" },
      { titulo: "Clair de Lune", artista: "Claude Debussy", nota: "Piano suave, dinámica tranquila.", url: "" },
      { titulo: "Spiegel im Spiegel", artista: "Arvo Pärt", nota: "Notas espaciadas y repetitivas que ayudan a bajar el ritmo mental.", url: "" },
      { titulo: "Gymnopédie No. 1", artista: "Erik Satie", nota: "Melodía lenta y predecible.", url: "" }
    ]
  },
  {
    id: "relajacion",
    nombre: "Relajación",
    descripcion: "Música para descansar la mente, leer o hacer una pausa durante el día.",
    canciones: [
      { titulo: "Comptine d'un autre été", artista: "Yann Tiersen", nota: "Piano amable para pausas cortas.", url: "" },
      { titulo: "Experience", artista: "Ludovico Einaudi", nota: "Crece despacio, sin cambios bruscos.", url: "" },
      { titulo: "Nuvole Bianche", artista: "Ludovico Einaudi", nota: "Ideal para estudiar con calma.", url: "" }
    ]
  },
  {
    id: "sueno",
    nombre: "Descanso y sueño",
    descripcion: "Pistas ambientales para los minutos previos a dormir. Mantén el volumen bajo.",
    canciones: [
      { titulo: "Music for Airports 1/1", artista: "Brian Eno", nota: "Ambiental, casi sin ritmo.", url: "" },
      { titulo: "An Ending (Ascent)", artista: "Brian Eno", nota: "Texturas largas y envolventes.", url: "" }
    ]
  },
  {
    id: "animo",
    nombre: "Mejorar el ánimo",
    descripcion: "Canciones luminosas para crear un ambiente positivo.",
    canciones: [
      { titulo: "Here Comes the Sun", artista: "The Beatles", nota: "Melodía cálida y optimista.", url: "" },
      { titulo: "Three Little Birds", artista: "Bob Marley & The Wailers", bpm: 74, nota: "Ritmo cercano a la calma activa.", url: "" }
    ]
  },
  {
    id: "activacion",
    nombre: "Activación física",
    descripcion: "Ritmos dinámicos para caminar, limpiar o hacer ejercicio.",
    canciones: [
      { titulo: "Don't Stop Me Now", artista: "Queen", bpm: 156, nota: "Alta energía para entrenar.", url: "" },
      { titulo: "Can't Stop the Feeling!", artista: "Justin Timberlake", bpm: 113, nota: "Ritmo constante para iniciar el día.", url: "" }
    ]
  }
];

/* =====================================================================
   A PARTIR DE AQUÍ SE DIBUJA LA PLAYLIST. NO NECESITAS EDITAR NADA.
   ===================================================================== */
(function () {
  const tabs = document.getElementById('playlistTabs');
  const info = document.getElementById('playlistInfo');
  const list = document.getElementById('playlistList');
  if (!tabs || !info || !list) return;

  function enlace(c) {
    if (c.url && c.url.trim()) return c.url.trim();
    const q = encodeURIComponent(c.titulo + ' ' + c.artista);
    return 'https://www.youtube.com/results?search_query=' + q;
  }

  function mostrar(id) {
    const pl = PLAYLISTS.find(p => p.id === id) || PLAYLISTS[0];
    if (!pl) return;

    tabs.querySelectorAll('button').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.id === pl.id));
    });

    info.textContent = pl.descripcion || '';
    list.innerHTML = '';

    if (!pl.canciones || pl.canciones.length === 0) {
      const vacio = document.createElement('li');
      vacio.className = 'track-empty';
      vacio.textContent = 'Esta lista aún no tiene canciones. Agrégalas en playlist.js.';
      list.appendChild(vacio);
      return;
    }

    pl.canciones.forEach(c => {
      const li = document.createElement('li');
      li.className = 'track';

      const texto = document.createElement('div');
      texto.className = 'track-text';

      const t = document.createElement('strong');
      t.textContent = c.titulo;
      const a = document.createElement('span');
      a.textContent = c.artista;
      texto.append(t, a);

      if (c.nota) {
        const n = document.createElement('em');
        n.textContent = c.nota;
        texto.appendChild(n);
      }

      const lado = document.createElement('div');
      lado.className = 'track-side';

      if (c.bpm) {
        const b = document.createElement('span');
        b.className = 'track-bpm';
        b.textContent = '~' + c.bpm + ' BPM';
        lado.appendChild(b);
      }

      const link = document.createElement('a');
      link.href = enlace(c);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'track-play';
      link.innerHTML = '<i class="fas fa-play" aria-hidden="true"></i> Escuchar';
      link.setAttribute('aria-label', 'Escuchar ' + c.titulo + ' de ' + c.artista);
      lado.appendChild(link);

      li.append(texto, lado);
      list.appendChild(li);
    });
  }

  PLAYLISTS.forEach(p => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.id = p.id;
    b.textContent = p.nombre;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => mostrar(p.id));
    tabs.appendChild(b);
  });

  if (PLAYLISTS.length) mostrar(PLAYLISTS[0].id);
})();
