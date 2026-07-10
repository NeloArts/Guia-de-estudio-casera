/**
 * data.js — Todo el contenido educativo de la Unidad 2, separado de la lógica
 * del juego. Cambiar textos o balancear dificultad se hace acá, sin tocar game.js.
 */

// ---- Mapa de estaciones (orden = dificultad creciente) --------------------
const STATIONS = [
  { id: "metodo",      title: "El Método Científico", subtitle: "Fácil · Los pasos básicos" },
  { id: "popper",      title: "Popper y la Falsabilidad", subtitle: "Fácil-Medio · Cazá cisnes" },
  { id: "kuhn",        title: "Kuhn y los Paradigmas", subtitle: "Medio · Resolvé y sobreviví la crisis" },
  { id: "lakatos",     title: "Lakatos y el Núcleo Duro", subtitle: "Medio-Difícil · Defendé el núcleo" },
  { id: "feyerabend",  title: "Feyerabend: Todo Vale", subtitle: "Difícil · Rompé la regla" },
  { id: "final",       title: "La Balanza y el Repaso", subtitle: "Final · Uní todo" }
];

// ---- Bitácora (glosario en criollo, se desbloquea al completar cada estación)
const GLOSSARY = {
  metodo: {
    term: "Método Hipotético-Deductivo",
    text: "Es la receta básica de cómo se supone que se hace ciencia: 1) ves algo raro (problema), " +
      "2) inventás una explicación posible (hipótesis), 3) pensás qué debería pasar si tu explicación " +
      "es correcta (predicción), 4) salís a comprobarlo (prueba), y 5) según el resultado, aceptás o " +
      "tirás a la basura tu explicación."
  },
  popper: {
    term: "Falsabilidad (Popper)",
    text: "Una idea es 'científica' solo si existe alguna forma posible de comprobar que está mal. " +
      "Ver mil cisnes blancos nunca prueba que TODOS los cisnes son blancos, pero un solo cisne negro " +
      "alcanza para tirar abajo esa afirmación. Por eso, para Popper, lo que hace fuerte a una teoría " +
      "no es que la confirmen, sino que sobreviva a los intentos serios de refutarla."
  },
  kuhn: {
    term: "Paradigma y Revolución Científica (Kuhn)",
    text: "Un paradigma es el conjunto de ideas, reglas y supuestos que comparte una comunidad " +
      "científica: son como los 'lentes' con que miran el mundo. Mientras el paradigma funciona bien, " +
      "los científicos hacen 'ciencia normal' (resuelven acertijos con las reglas de siempre). Cuando " +
      "se acumulan demasiadas anomalías (cosas que el paradigma no puede explicar), llega una crisis, " +
      "y a veces esa crisis termina en una revolución científica: se cambia todo el paradigma por otro."
  },
  lakatos: {
    term: "Programa de Investigación (Lakatos)",
    text: "Lakatos dice que los científicos no trabajan con una sola teoría suelta, sino con un " +
      "'programa' completo. Este programa tiene un núcleo duro (las ideas centrales, que el equipo " +
      "protege y no toca) rodeado por un cinturón protector (hipótesis extra que se ajustan para " +
      "absorber los golpes de la evidencia y salvar al núcleo). Si el programa sigue generando cosas " +
      "nuevas útiles, está en buena forma (progresivo); si solo agrega parches sin aportar nada nuevo, " +
      "está en decadencia (degenerativo)."
  },
  feyerabend: {
    term: "Anarquismo Metodológico (Feyerabend)",
    text: "Feyerabend piensa que no existe una única receta o método que garantice el éxito " +
      "científico. Si mirás la historia real, muchos avances importantes pasaron justamente porque " +
      "alguien rompió las reglas 'correctas' del momento. Su frase resumen es 'todo vale': ninguna " +
      "regla metodológica debería aplicarse siempre y a cualquier costo."
  },
  final: {
    term: "Comunidad Científica y Garantía de Verdad (Heler)",
    text: "No existe una fórmula matemática perfecta que decida solita si una hipótesis es verdadera. " +
      "En la práctica, es la comunidad científica la que decide, sopesando argumentos a favor y en " +
      "contra —y ahí también entran cosas 'no tan lógicas', como qué tan bien encaja con lo que ya se " +
      "creía (el paradigma vigente) o qué tan conveniente resulta la decisión. Por eso se dice que la " +
      "'garantía de verdad' de la ciencia es, en el fondo, un proceso social, no una certeza absoluta."
  }
};

// ---- Estación 1: Método Científico (orden de tarjetas) ---------------------
const METHOD_STEPS = [
  { id: "m1", order: 1, label: "Observás algo raro o que no entendés bien (el PROBLEMA)" },
  { id: "m2", order: 2, label: "Inventás una posible explicación (la HIPÓTESIS)" },
  { id: "m3", order: 3, label: "Pensás qué tendría que pasar en la realidad si tu explicación es cierta (la PREDICCIÓN)" },
  { id: "m4", order: 4, label: "Salís a comprobarlo con un experimento u observación (la PRUEBA)" },
  { id: "m5", order: 5, label: "Según el resultado, aceptás tu explicación (por ahora) o la descartás (la CONCLUSIÓN)" }
];

// ---- Estación 2: Popper -----------------------------------------------------
const POPPER_SWAN_COUNT = 9; // cisnes blancos antes de que aparezca el negro

const POPPER_STATEMENTS = [
  { text: "Mañana va a llover en esta ciudad.", falsable: true,
    why: "Podés esperar a mañana y mirar si llueve o no. Hay forma de comprobarlo." },
  { text: "El agua hierve a 100°C al nivel del mar.", falsable: true,
    why: "Lo podés medir con un termómetro. Si no hierve a esa temperatura, la afirmación cae." },
  { text: "Todo lo que pasa en tu vida, pasa 'por una razón cósmica'.", falsable: false,
    why: "Cualquier cosa que pase, buena o mala, se puede usar para 'confirmar' esta frase. Nunca hay un hecho que pueda contradecirla." },
  { text: "Existe un espíritu invisible que nunca deja ninguna huella detectable.", falsable: false,
    why: "Como nunca deja rastro por definición, no hay ningún experimento posible que pueda encontrarlo o descartarlo." },
  { text: "Los objetos, al soltarlos, caen hacia el suelo por la gravedad.", falsable: true,
    why: "Alcanzaría con encontrar UN objeto que no caiga en esas condiciones para poner en duda la afirmación." },
  { text: "Si te va mal, es porque 'el universo estaba en tu contra'.", falsable: false,
    why: "No hay manera de comprobar ni descartar 'que el universo estaba en tu contra'. Sirve para explicar cualquier resultado." }
];

// ---- Estación 3: Kuhn -------------------------------------------------------
// Grilla 3x3. Los índices marcados como anómalos nunca se resuelven en la
// primera vuelta (ciencia normal); solo se "resuelven" después de la revolución.
const KUHN_GRID_SIZE = 9;
const KUHN_ANOMALY_INDEXES = [2, 5, 7];

// ---- Estación 4: Lakatos ----------------------------------------------------
const LAKATOS_BELT_SLOTS = 5;
const LAKATOS_CORE_HP = 3;
const LAKATOS_ROUNDS = [
  { timeLimitMs: 4200 }, { timeLimitMs: 4000 }, { timeLimitMs: 3600 },
  { timeLimitMs: 3400 }, { timeLimitMs: 3000 }, { timeLimitMs: 2700 },
  { timeLimitMs: 2400 }, { timeLimitMs: 2200 }
];
const LAKATOS_WIN_THRESHOLD = 5; // mínimo de anomalías absorbidas para "programa progresivo"

// ---- Estación 5: Feyerabend --------------------------------------------------
// Grilla chica y fija, verificada a mano. 'start' y 'goal' son pisables;
// 'open' es camino; 'gap' y 'void' no se pueden pisar nunca.
const FEYER_GRID = [
  ["start", "open", "gap",  "open", "open", "goal"],
  ["void",  "open", "open", "open", "void", "void"]
];

// ---- Estación Final: la balanza ---------------------------------------------
const BALANCE_INTRO =
  "Un grupo de científicos tiene que decidir si acepta una hipótesis nueva. " +
  "Arrastrá (o tocá) cada argumento hacia el platillo que corresponda: ¿suma para ACEPTARLA o para RECHAZARLA?";

const BALANCE_CHIPS = [
  { text: "Los experimentos no encontraron ningún caso que la contradiga.", side: "aceptar" },
  { text: "Apareció un resultado que la contradice claramente.", side: "rechazar" },
  { text: "Encaja perfecto con lo que la comunidad científica ya daba por cierto.", side: "aceptar" },
  { text: "A los investigadores les conviene que se acepte: ya invirtieron años en ella.", side: "aceptar" },
  { text: "Un colega repitió el experimento y le dio un resultado distinto.", side: "rechazar" }
];

// ---- Repaso final mixto (Verdadero / Falso) ---------------------------------
const REVIEW_QUESTIONS = [
  { text: "Para Popper, ver muchos casos que confirman una idea la vuelve absolutamente verdadera.", answer: false },
  { text: "Una teoría científica, para Popper, tiene que poder ser refutada por algún hecho posible.", answer: true },
  { text: "Para Kuhn, un paradigma es simplemente 'el método correcto', igual en todas las épocas.", answer: false },
  { text: "Según Kuhn, cuando se acumulan muchas anomalías puede llegar una revolución científica.", answer: true },
  { text: "Para Lakatos, el 'núcleo duro' es la parte de un programa que se protege y no se toca.", answer: true },
  { text: "Feyerabend sostenía que existe un único método que garantiza siempre el éxito científico.", answer: false },
  { text: "Según Heler, la decisión de aceptar una hipótesis es un proceso puramente lógico, sin factores sociales.", answer: false }
];
