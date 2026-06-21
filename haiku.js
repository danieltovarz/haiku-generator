#!/usr/bin/env node

// Palabras organizadas por sílabas: { silabas: ["palabra", ...] }
const palabras = {
  naturaleza: {
    1: ["mar", "sol", "luz", "río", "flor", "voz", "viento", "lluvia"],
    2: ["luna", "nube", "brisa", "piedra", "bosque", "selva", "niebla"],
    3: ["montaña", "cascada", "tormenta", "mariposa", "amanecer"],
    4: ["primavera", "horizonte", "naturaleza"],
  },
  emociones: {
    1: ["paz", "fe", "bien", "mal", "sed"],
    2: ["calma", "sueño", "miedo", "queja", "llanto"],
    3: ["silencio", "tristeza", "alegría", "nostalgia"],
    4: ["serenidad", "melancolía"],
  },
  colores: {
    1: ["gris", "rojo", "azul", "verde", "blanco"],
    2: ["dorado", "negro", "lila", "violeta"],
    3: ["escarlata", "turquesa", "plateado"],
  },
  acciones: {
    1: ["cae", "vuela", "crece", "duerme", "llora"],
    2: ["susurra", "camina", "florece", "murmura", "tiembla"],
    3: ["despierta", "respira", "recuerda", "aparece"],
    4: ["desvanece"],
  },
  conectores: {
    1: ["en", "con", "de", "sin", "y", "el", "la", "un", "una"],
    2: ["sobre", "entre", "bajo", "desde", "hacia", "dentro"],
    3: ["debajo", "encima", "alrededor"],
  },
};

function pick(categoria, silabas) {
  const lista = palabras[categoria][silabas];
  if (!lista || lista.length === 0) return null;
  return lista[Math.floor(Math.random() * lista.length)];
}

// Construye un verso con exactamente N sílabas usando combinaciones
function construirVerso(objetivo) {
  const intentos = 200;
  for (let i = 0; i < intentos; i++) {
    const cats = Object.keys(palabras);
    let verso = [];
    let restantes = objetivo;

    while (restantes > 0) {
      const maxSil = Math.min(restantes, 4);
      const posibles = [];
      for (let s = 1; s <= maxSil; s++) {
        for (const cat of cats) {
          if (palabras[cat][s] && palabras[cat][s].length > 0) {
            posibles.push({ cat, s });
          }
        }
      }
      if (posibles.length === 0) break;
      const elegido = posibles[Math.floor(Math.random() * posibles.length)];
      const palabra = pick(elegido.cat, elegido.s);
      if (!palabra) break;
      verso.push(palabra);
      restantes -= elegido.s;
    }

    if (restantes === 0) return verso.join(" ");
  }
  // Fallback con versos prediseñados
  const fallbacks = {
    5: ["el sol cae al mar", "luna gris en paz", "brisa sin calma"],
    7: ["la montaña duerme sola", "niebla sobre el río oscuro", "mariposa entre las nubes"],
  };
  const lista = fallbacks[objetivo];
  return lista ? lista[Math.floor(Math.random() * lista.length)] : "...";
}

function generarHaiku() {
  return [
    construirVerso(5),
    construirVerso(7),
    construirVerso(5),
  ];
}

const marcos = [
  ["╔══════════════════════════╗", "║  🌸  HAIKU ALEATORIO  🌸  ║", "╚══════════════════════════╝"],
  ["┌──────────────────────────┐", "│  🍃  HAIKU ALEATORIO  🍃  │", "└──────────────────────────┘"],
  ["╭──────────────────────────╮", "│  🌊  HAIKU ALEATORIO  🌊  │", "╰──────────────────────────╯"],
];

function mostrarHaiku(lineas) {
  const marco = marcos[Math.floor(Math.random() * marcos.length)];
  const separadores = ["✦", "·", "~", "—"];
  const sep = separadores[Math.floor(Math.random() * separadores.length)];

  console.log("\n" + marco[0]);
  console.log(marco[1]);
  console.log(marco[2]);
  console.log();
  lineas.forEach((linea) => {
    console.log(`    ${linea}`);
  });
  console.log();
  console.log(`    ${sep.repeat(26)}`);
  console.log(`    5 ${sep} 7 ${sep} 5 sílabas`);
  console.log();
}

// ── Main ──────────────────────────────────────────────
const args = process.argv.slice(2);
const cantidad = parseInt(args[0]) || 1;

console.log("\n🎋 Generador de Haikus Aleatorios");
console.log("══════════════════════════════════");

for (let i = 0; i < cantidad; i++) {
  const haiku = generarHaiku();
  mostrarHaiku(haiku);
  if (cantidad > 1 && i < cantidad - 1) {
    console.log("          * * *\n");
  }
}

console.log('💡 Tip: ejecuta "node haiku.js 3" para generar 3 haikus a la vez\n');
