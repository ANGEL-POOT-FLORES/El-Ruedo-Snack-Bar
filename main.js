const DATOS_RESTAURANTE = {
  nombre: "El Ruedo Snack Bar",
  horario: "Horario: Martes a Domingo 2:00pm – 10:00pm",
  telefono: "(984) 745 41 41",
  pedidosOReservaciones: "Pedidos o Reservaciones: (984) 745 41 41",
  direccion: "Av. Santiago Pacheco Cruz entre Calle 80a y 82 Felipe carrillo Puerto, Quintana Roo.",
  facebook: "El Ruedo Snack Bar",
  facebookUrl: "https://www.facebook.com/share/1KxRqjkS12/",
  instagram: "ElRuedoSnackBar",
  instagramUrl: "https://www.instagram.com/elruedosnackbar?gwpx=enRkNHd5NjhpNWxk",
  logo: "assets/logo-el-ruedo.png",
  logoAlt: "Logo circular de Snack bar el ruedo",
  moneda: "MXN",
  locale: "es-MX"
};

const RUTA_TITULOS_IMG = "assets";
const EXTENSION_TITULOS_IMG = "png";

const GRUPOS_MENU = [
  { id: "alimentos", titulo: "Alimentos", img: "assets/alimentos.png" },
  { id: "bebidas", titulo: "Bebidas", img: "assets/bebidas.png" }
];

const MENU_SECCIONES = [
  {
    id: "alitas",
    grupo: "alimentos",
    titulo: "Alitas",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "FRITAS, EMPANIZADAS, BBQ, TAMARINDO, HABANERO, BUFALO Y MANGO HABANERO.",
      incluye: "",
      variantes: [
        { nombre: "7 PIEZAS", precio: 150 },
        { nombre: "10 PIEZAS", precio: 185 },
        { nombre: "14 PIEZAS", precio: 230 },
        { nombre: "18 PIEZAS", precio: 300 }
      ]
    }
  },
  {
    id: "boneless",
    grupo: "alimentos",
    titulo: "Boneless",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "BBQ, PIÑA, TAMARINDO, HABANERO PARMESANO, BUFALO Y MANGO HABANERO.",
      incluye: "PAPAS A LA FRANCESA",
      variantes: [
        { nombre: "7 PIEZAS", precio: 160 },
        { nombre: "10 PIEZAS", precio: 195 },
        { nombre: "14 PIEZAS", precio: 240 }
      ]
    }
  },
  {
    id: "hamburguesas",
    grupo: "alimentos",
    titulo: "Hamburguesas",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "PAPAS A LA FRANCESA",
      variantes: [
        { nombre: "CARNE DE CERDO", precio: 135 },
        { nombre: "ARRACHERA", precio: 145 },
        { nombre: "POLLO", precio: 145 },
        { nombre: "HAWAIANA", precio: 145 }
      ]
    }
  },
  {
    id: "hot-dog",
    grupo: "alimentos",
    titulo: "Hot Dog",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "PAPAS A LA FRANCESA",
      variantes: [
        { nombre: "HOT DOG SENCILLO", precio: 70 },
        { nombre: "HOT DOG ESPECIAL", precio: 85 }
      ]
    }
  },
  {
    id: "para-compartir",
    grupo: "alimentos",
    titulo: "Para Compartir",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      descripcion: "SUJETO A DISPONIBILIDAD",
      variantes: [
        { nombre: "ORDEN DE PAPAS A LA FRANCESA", precio: 95 },
        { nombre: "GUACAMOLE", precio: 125 },
        { nombre: "GUACAMOLE CON CHAPULINES OAXAQUEÑOS", precio: 140 }
      ]
    }
  },
  {
    id: "nachos",
    grupo: "alimentos",
    titulo: "Nachos",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "CHILLI BEANS", precio: 145 },
        { nombre: "AL PASTOR", precio: 160 },
        { nombre: "CHORIZO", precio: 155 },
        { nombre: "PECHUGA DE POLLO", precio: 165 },
        { nombre: "ARRACHERA", precio: 175 },
        { nombre: "CARNE ASADA", precio: 160 }
      ]
    }
  },
  {
    id: "especialidades",
    grupo: "alimentos",
    titulo: "Especialidades",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "FILETE DE ARRACHERA CON CHORIZO", precio: 255 },
        { nombre: "TACOS DE ARRACHERA CON QUESO (3 PIEZAS)", precio: 175 },
        { nombre: "PECHUGA DE POLLO AL GUSTO (AL MOJO DE AJO / A LA DIABLA / A LA MANTEQUILLA)", precio: 195 },
        { nombre: "PECHUGA RELLENA DE ESPINACA CON SALSA DE 3 QUESOS", precio: 215 },
        { nombre: "PECHUGA RELLENA DE CAMARON CON SALSA DE CHAMPIÑON", precio: 225 },
        { nombre: "ENSALADA MIXTA CON PECHUGA DE POLLO", precio: 175 }
      ]
    }
  },
  {
    id: "cortes-finos",
    grupo: "alimentos",
    titulo: "Cortes Finos",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      descripcion: "SUJETO A DISPONIBILIDAD.",
      variantes: [
        { nombre: "AL ROMERO O SALSA DE VINO TINTO" },
        { nombre: "RIB EYE" },
        { nombre: "NEW YORK" },
        { nombre: "T-BONE" },
        { nombre: "LANGOSTA" }
      ]
    }
  },
  {
    id: "fajitas-con-queso-gratinado",
    grupo: "alimentos",
    titulo: "Fajitas Con Queso Gratinado",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "PECHUGA DE POLLO ARRACHERA", precio: 170 },
        { nombre: "ARRACHERA", precio: 180 },
        { nombre: "CARNE ASADA", precio: 160 }
      ]
    }
  },
  {
    id: "alambres-con-queso-gratinado",
    grupo: "alimentos",
    titulo: "Alambres Con Queso Gratinado",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "PECHUGA DE POLLO ARRACHERA", precio: 175 },
        { nombre: "ARRACHERA", precio: 185 },
        { nombre: "CARNE ASADA", precio: 165 }
      ]
    }
  },
  {
    id: "queso-fundido",
    grupo: "alimentos",
    titulo: "Queso Fundido",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "CARNE ASADA", precio: 165 },
        { nombre: "ARRACHERA", precio: 185 },
        { nombre: "CHORIZO", precio: 160 },
        { nombre: "CHAMPIÑONES", precio: 160 }
      ]
    }
  },
  {
    id: "pastas",
    grupo: "alimentos",
    titulo: "Pastas",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "CAMARÓN A LA ARRABIATA", precio: 175 },
        { nombre: "BOLOÑESA", precio: 160 },
        { nombre: "SALSA DE QUESO Y PECHUGA DE POLLO", precio: 170 },
        { nombre: "SALSA DE QUESO Y CAMARONES", precio: 180 },
        { nombre: "CURRY CON CAMARÓN", precio: 175 },
        { nombre: "CURRY CON PECHUGA DE POLLO", precio: 170 },
        { nombre: "BAMI GORENG CON CARNE ASADA", precio: 160 },
        { nombre: "ALFREDO", precio: 160 },
        { nombre: "ALFREDO CON CAMARÓN", precio: 190 },
        { nombre: "ALFREDO CON PECHUGA DE POLLO", precio: 180 },
        { nombre: "ALFREDO CON ARRACHERA", precio: 195 }
      ]
    }
  },
  {
    id: "arroz-frito",
    grupo: "alimentos",
    titulo: "Arroz Frito",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "ARRACHERA", precio: 175 },
        { nombre: "PECHUGA DE POLLO", precio: 170 },
        { nombre: "CARNE ASADA", precio: 160 },
        { nombre: "CAMARÓN", precio: 175 }
      ]
    }
  },
  {
    id: "molcajetes",
    grupo: "alimentos",
    titulo: "Molcajetes",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "CAMARÓN", precio: 265 },
        { nombre: "ARRACHERA", precio: 270 },
        { nombre: "CHULETA", precio: 250 },
        { nombre: "PECHUGA DE POLLO", precio: 260 },
        { nombre: "MAR Y TIERRA (ARRACHERA Y CAMARÓN)", precio: 295 }
      ]
    }
  },
  {
    id: "camarones",
    grupo: "alimentos",
    titulo: "Camarones",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        {
          nombre: "CAMARÓN AL GUSTO",
          nota: "AL MOJO DE AJO / A LA DIABLA / A LA MANTEQUILLA.",
          precio: 195
        },
        { nombre: "CAMARÓN EMPANIZADO CON PHILADELPHIA", precio: 205 },
        { nombre: "CAMARÓN MOMIA (ENVUELTO CON TOCINO)", precio: 270 },
        { nombre: "CAMARÓN AL COCO", precio: 205 },
        { nombre: "TACOS DE CAMARÓN", precio: 175 },
        { nombre: "CÓCTEL DE CAMARÓN", precio: 175 }
      ]
    }
  },
  {
    id: "ceviche-y-mariscos",
    grupo: "alimentos",
    titulo: "Ceviche y Mariscos",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "CEVICHE INDIVIDUAL", precio: 185 },
        { nombre: "CEVICHE MEDIANO", precio: 260 },
        { nombre: "CEVICHE GRANDE", precio: 330 },
        { nombre: "SOPA DE MARISCOS", precio: 210 }
      ]
    }
  },
  {
    id: "postres",
    grupo: "alimentos",
    titulo: "Postres",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "HELADO TEMPURA", precio: 75 },
        { nombre: "BOLAS DE HELADO", precio: 65 }
      ]
    }
  },
  {
    id: "bebidas-sin-alcohol",
    grupo: "bebidas",
    titulo: "Bebidas Sin Alcohol",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "CHOCO BANANA", precio: 75 },
        { nombre: "FRESADA", precio: 75 },
        { nombre: "CONGA", precio: 75 },
        { nombre: "CLAMATO PREPARADO", precio: 75 },
        { nombre: "LIMONADA", precio: 35 },
        { nombre: "LIMONADA CON FRESA", precio: 40 },
        { nombre: "LIMONADA CON PEPINO", precio: 40 },
        { nombre: "NARANJADA", precio: 35 },
        { nombre: "JAMAICA", precio: 35 },
        { nombre: "REFRESCOS", precio: 30 },
        { nombre: "AGUA EMBOTELLADA", precio: 30 },
        { nombre: "CAFÉ AMERICANO", precio: 45 },
        { nombre: "CAFÉ CON LECHE", precio: 55 },
        { nombre: "CAPUCHINO", precio: 65 }
      ]
    }
  },
  {
    id: "bebidas-con-alcohol",
    grupo: "bebidas",
    titulo: "Bebidas Con Alcohol",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "MARGARITA (LIMÓN / FRESA / TAMARINDO)", precio: 90 },
        { nombre: "PIÑA COLADA", precio: 90 },
        { nombre: "DAIQUIRI (LIMÓN, FRESA)", precio: 90 },
        { nombre: "TEQUILA SUNRISE", precio: 90 },
        { nombre: "DESARMADOR", precio: 85 },
        { nombre: "SEX ON THE BEACH", precio: 90 },
        { nombre: "LUCES DE LA HABANA", precio: 90 },
        { nombre: "MOJITO", precio: 90 },
        { nombre: "SUBMARINO", precio: 90 },
        { nombre: "PERRO SALADO", precio: 85 },
        { nombre: "PALOMA", precio: 85 },
        { nombre: "GIN TONIC", precio: 85 },
        { nombre: "CHOCO CHIPS", precio: 90 },
        { nombre: "SANGRÍA", precio: 85 },
        { nombre: "TINTO DE VERANO", precio: 90 },
        { nombre: "VODKA TONIC", precio: 85 },
        { nombre: "CAIPIRIÑA", precio: 85 },
        { nombre: "MARTINI FRESA", precio: 95 },
        { nombre: "MARTINI SUCIO", precio: 95 },
        { nombre: "MARTINI MANZANA", precio: 95 },
        { nombre: "ALFONSO XII", precio: 85 },
        { nombre: "MEDIAS DE SEDA", precio: 85 },
        { nombre: "CHARRO NEGRO", precio: 85 },
        { nombre: "CUBA LIBRE", precio: 85 },
        { nombre: "BLUE LAGOON", precio: 85 },
        { nombre: "PERLA NEGRA", precio: 135 },
        { nombre: "MEZCALITAS (JAMAICA / TAMARINDO / MARACUYÁ)", precio: 145 },
        { nombre: "APEROL SPRITZ", precio: 135 },
        { nombre: "NEGRONI", precio: 135 },
        { nombre: "CARAJILLO CLÁSICO", precio: 135 },
        { nombre: "CARAJILLO BAILEYS", precio: 145 }
      ]
    }
  },
  {
    id: "vinos",
    grupo: "bebidas",
    titulo: "Vinos",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "VINO TINTO DE LA CASA", precio: 90 },
        { nombre: "VINO BLANCO DE LA CASA", precio: 90 }
      ]
    }
  },
  {
    id: "al-copeo",
    grupo: "bebidas",
    titulo: "Al Copeo",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "BRANDY TORRES", precio: 95 },
        { nombre: "ETIQUETA NEGRA JW", precio: 110 },
        { nombre: "ETIQUETA ROJA JW", precio: 95 },
        { nombre: "RON BACARDÍ AÑEJO", precio: 85 },
        { nombre: "RON BACARDÍ BLANCO", precio: 85 },
        { nombre: "RON BACARDÍ SOLERA", precio: 90 },
        { nombre: "RON CAPTAIN MORGAN", precio: 90 },
        { nombre: "RON MALIBU", precio: 90 },
        { nombre: "TEQUILA 1800", precio: 105 },
        { nombre: "TEQUILA JOSÉ CUERVO REPOSADO", precio: 90 },
        { nombre: "TEQUILA JOSÉ CUERVO TRADICIONAL", precio: 95 },
        { nombre: "TEQUILA DON JULIO REPOSADO", precio: 105 },
        { nombre: "TEQUILA DON JULIO BLANCO", precio: 110 },
        { nombre: "TEQUILA HERRADURA ULTRA", precio: 115 },
        { nombre: "TEQUILA CORRALEJO", precio: 110 },
        { nombre: "VODKA GREY GOOSE", precio: 115 },
        { nombre: "VODKA BELVEDERE", precio: 115 },
        { nombre: "VODKA ABSOLUT", precio: 90 },
        { nombre: "VODKA ABSOLUT MANDRIN", precio: 85 },
        { nombre: "VODKA ABSOLUT RASPBERRY", precio: 85 },
        { nombre: "VODKA SMIRNOFF", precio: 85 },
        { nombre: "BAILEYS", precio: 90 },
        { nombre: "WHISKY BUCHANAN'S 12 AÑOS", precio: 110 },
        { nombre: "WHISKY CHIVAS REGAL", precio: 110 },
        { nombre: "WHISKY JIM BEAM", precio: 90 },
        { nombre: "WHISKY J&B", precio: 90 },
        { nombre: "WHISKY JACK DANIEL'S", precio: 110 },
        { nombre: "WHISKY WILLIAM LAWSON'S", precio: 85 },
        { nombre: "COÑAC", precio: 140 },
        { nombre: "LICOR 43", precio: 95 },
        { nombre: "LICOR DE ANÍS SAMBUCA VACCARI", precio: 85 }
      ]
    }
  },
  {
    id: "cervezas",
    grupo: "bebidas",
    titulo: "Cervezas",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "INDIO", precio: 40 },
        { nombre: "SOL", precio: 40 },
        { nombre: "TECATE LIGHT", precio: 40 },
        { nombre: "XX LAGER", precio: 40 },
        { nombre: "XX ÁMBAR", precio: 40 },
        { nombre: "HEINEKEN", precio: 40 },
        { nombre: "CORONA", precio: 40 },
        { nombre: "PACÍFICO", precio: 40 },
        { nombre: "VICTORIA", precio: 40 },
        { nombre: "NEGRA MODELO", precio: 45 },
        { nombre: "MODELO ESPECIAL", precio: 45 },
        { nombre: "MICHELOB ULTRA", precio: 45 }
      ]
    }
  },
  {
    id: "micheladas",
    grupo: "bebidas",
    titulo: "Micheladas",
    usarImagenTitulo: true,
    bloqueUnico: {
      sabores: "",
      incluye: "",
      variantes: [
        { nombre: "MICHELADA", precio: 85 },
        { nombre: "OJO ROJO", precio: 90 },
        { nombre: "CHELADA", precio: 85 },
        { nombre: "MICHELADA LITRO", precio: 140 },
        { nombre: "OJO ROJO LITRO", precio: 150 },
        { nombre: "CHELADA LITRO", precio: 135 }
      ]
    }
  }
];

const $ = (id) => document.getElementById(id);

const tituloEl = $("titulo-restaurante");
const subtituloEl = $("subtitulo-restaurante");
const pedidosEl = $("pedidos-restaurante");
const pedidosEnlaceEl = $("pedidos-enlace");
const direccionEl = $("direccion-restaurante");
const direccionEnlaceEl = $("direccion-enlace");
const facebookEl = $("facebook-restaurante");
const facebookEnlaceEl = $("facebook-enlace");
const instagramEl = $("instagram-restaurante");
const instagramEnlaceEl = $("instagram-enlace");
const logoEl = $("logo-restaurante");
const seccionesEl = $("menu-secciones");

const formatearDinero = (monto) => {
  try {
    return new Intl.NumberFormat(DATOS_RESTAURANTE.locale || "es-MX", {
      style: "currency",
      currency: DATOS_RESTAURANTE.moneda || "MXN",
      maximumFractionDigits: 0
    }).format(monto);
  } catch {
    return `$${monto}`;
  }
};

const escaparHTML = (texto) =>
  String(texto ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));

function obtenerUrlMapa(direccion) {
  const destino = encodeURIComponent((direccion || "").trim());
  const esApple = /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent);
  return esApple
    ? `https://maps.apple.com/?daddr=${destino}&dirflg=d`
    : `https://www.google.com/maps/dir/?api=1&destination=${destino}`;
}

function obtenerUrlWhatsApp(telefono) {
  const soloDigitos = String(telefono || "").replace(/\D/g, "");
  if (!soloDigitos) return "";
  const numeroInternacional = soloDigitos.length === 10 ? `52${soloDigitos}` : soloDigitos;
  return `https://wa.me/${numeroInternacional}`;
}

function obtenerSrcTitulo(sec) {
  if (typeof sec.tituloImg === "string" && sec.tituloImg.trim()) {
    return sec.tituloImg.trim();
  }
  const ext = (sec.tituloImgExt || EXTENSION_TITULOS_IMG).replace(/^\./, "");
  return `${RUTA_TITULOS_IMG}/${sec.id}.${ext}`;
}

function renderTituloSeccion(sec) {
  const textoSeguro = escaparHTML(sec.titulo);
  const fallbackHTML = `<span class="seccion-menu__texto">${textoSeguro}</span>`;

  if (!sec.usarImagenTitulo && !sec.tituloImg) {
    return fallbackHTML;
  }

  const src = escaparHTML(obtenerSrcTitulo(sec));
  return `
    <span class="seccion-menu__media">
      <img
        class="seccion-menu__img"
        src="${src}"
        alt="${textoSeguro}"
        loading="lazy"
        decoding="async"
      />
    </span>
  `;
}

function renderEncabezadoGrupo(grupo) {
  const textoSeguro = escaparHTML(grupo.titulo);
  const srcSeguro = escaparHTML(grupo.img);
  return `
    <div class="grupo-menu__encabezado">
      <img
        class="grupo-menu__img"
        src="${srcSeguro}"
        alt="${textoSeguro}"
        loading="lazy"
        decoding="async"
      />
    </div>
  `;
}

function activarFallbackImagenesTitulo() {
  if (!seccionesEl) return;
  seccionesEl.querySelectorAll(".seccion-menu__img").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        const media = img.closest(".seccion-menu__media");
        const texto = img.getAttribute("alt") || "";
        if (media) {
          media.outerHTML = `<span class="seccion-menu__texto">${escaparHTML(texto)}</span>`;
        }
      },
      { once: true }
    );
  });
}

function activarFallbackImagenesGrupo() {
  if (!seccionesEl) return;
  seccionesEl.querySelectorAll(".grupo-menu__img").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        const encabezado = img.closest(".grupo-menu__encabezado");
        const texto = img.getAttribute("alt") || "";
        if (encabezado) {
          encabezado.innerHTML = `<span class="grupo-menu__texto">${escaparHTML(texto)}</span>`;
        }
      },
      { once: true }
    );
  });
}

function pintarCabecera() {
  try {
    document.title = DATOS_RESTAURANTE.nombre;
    if (tituloEl) tituloEl.textContent = DATOS_RESTAURANTE.nombre;
    if (subtituloEl) {
      subtituloEl.textContent = DATOS_RESTAURANTE.horario || "";
    }

    const telefonoTexto =
      DATOS_RESTAURANTE.telefono ||
      (DATOS_RESTAURANTE.pedidosOReservaciones || "")
        .replace(/^Pedidos o Reservaciones:\s*/i, "")
        .trim();

    if (pedidosEl) pedidosEl.textContent = telefonoTexto;
    if (pedidosEnlaceEl) {
      const urlWhatsApp = obtenerUrlWhatsApp(telefonoTexto);
      if (urlWhatsApp) {
        pedidosEnlaceEl.href = urlWhatsApp;
        pedidosEnlaceEl.target = "_blank";
        pedidosEnlaceEl.rel = "noopener noreferrer";
        pedidosEnlaceEl.style.display = "";
      } else {
        pedidosEnlaceEl.style.display = "none";
      }
    }

    if (direccionEl) direccionEl.textContent = DATOS_RESTAURANTE.direccion || "";
    if (direccionEnlaceEl && DATOS_RESTAURANTE.direccion) {
      direccionEnlaceEl.href = obtenerUrlMapa(DATOS_RESTAURANTE.direccion);
    }
    if (facebookEl) facebookEl.textContent = DATOS_RESTAURANTE.facebook || "Facebook";
    if (facebookEnlaceEl && DATOS_RESTAURANTE.facebookUrl) {
      facebookEnlaceEl.href = DATOS_RESTAURANTE.facebookUrl;
    }
    if (instagramEl) instagramEl.textContent = DATOS_RESTAURANTE.instagram || "Instagram";
    if (instagramEnlaceEl && DATOS_RESTAURANTE.instagramUrl) {
      instagramEnlaceEl.href = DATOS_RESTAURANTE.instagramUrl;
    }
    if (logoEl && DATOS_RESTAURANTE.logo) {
      logoEl.src = DATOS_RESTAURANTE.logo;
      logoEl.alt = DATOS_RESTAURANTE.logoAlt || DATOS_RESTAURANTE.nombre;
      logoEl.addEventListener(
        "error",
        () => {
          logoEl.style.display = "none";
        },
        { once: true }
      );
    }
  } catch (err) {
    console.error("Error en pintarCabecera:", err);
  }
}

function pintarBloqueUnico(bloque) {
  const saboresHTML = bloque.sabores
    ? `<p class="tarjeta-platillo__sabores"><strong>Sabores:</strong> ${escaparHTML(bloque.sabores)}</p>`
    : "";

  const incluyeHTML = bloque.incluye
    ? `<p class="tarjeta-platillo__incluye"><strong>Incluye:</strong> ${escaparHTML(bloque.incluye)}</p>`
    : "";

  const descripcionHTML = bloque.descripcion
    ? `<p class="tarjeta-platillo__descripcion">${escaparHTML(bloque.descripcion)}</p>`
    : "";

  const variantesHTML = (bloque.variantes || [])
    .map((v) => {
      const precioHTML =
        typeof v.precio === "number" && !Number.isNaN(v.precio)
          ? `<span class="tarjeta-platillo__precio">${formatearDinero(v.precio)}</span>`
          : "";

      const notaHTML = v.nota
        ? `<p class="tarjeta-platillo__nota">${escaparHTML(v.nota)}</p>`
        : "";

      return `
        <div class="tarjeta-platillo__fila">
          <div class="tarjeta-platillo__info">
            <span class="tarjeta-platillo__nombre">${escaparHTML(v.nombre)}</span>
            ${notaHTML}
          </div>
          ${precioHTML}
        </div>
      `;
    })
    .join("");

  return `
    <div class="tarjeta-platillo">
      ${saboresHTML}
      ${incluyeHTML}
      ${descripcionHTML}
      <div class="tarjeta-platillo__variantes">
        ${variantesHTML}
      </div>
    </div>
  `;
}

function pintarMenu() {
  if (!seccionesEl) return;

  try {
    const html = GRUPOS_MENU.map((grupo) => {
      const seccionesDelGrupo = MENU_SECCIONES.filter((s) => s.grupo === grupo.id);
      if (!seccionesDelGrupo.length) return "";

      const seccionesHTML = seccionesDelGrupo
        .map(
          (sec) => `
            <section id="${escaparHTML(sec.id)}" class="seccion-menu">
              <h2 class="seccion-menu__titulo">
                ${renderTituloSeccion(sec)}
              </h2>
              ${sec.bloqueUnico ? pintarBloqueUnico(sec.bloqueUnico) : ""}
            </section>
          `
        )
        .join("");

      return `
        <div id="grupo-${escaparHTML(grupo.id)}" class="grupo-menu">
          ${renderEncabezadoGrupo(grupo)}
          <div class="grupo-menu__grid">
            ${seccionesHTML}
          </div>
        </div>
      `;
    }).join("");

    seccionesEl.innerHTML = html;
    activarFallbackImagenesGrupo();
    activarFallbackImagenesTitulo();
  } catch (err) {
    console.error("Error en pintarMenu:", err);
  }
}

function iniciar() {
  pintarCabecera();
  pintarMenu();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciar);
} else {
  iniciar();
}

