// todos los textos de la landing en un sitio, los componentes solo los pintan

export const funciones = [
    {
        titulo: "Delta en directo",
        texto: "Mientras todavía estás en la curva la pantalla te dice si vas por delante o por detrás de tu mejor vuelta. Verde, sigue así. Amarillo, algo has hecho mal en la frenada.",
        destacada: true
    },
    {
        titulo: "GPS a 25 Hz",
        texto: "Sabe dónde estás cada cuatro centésimas. Suficiente para separar la trazada buena de la que te has comido el piano.",
        destacada: false
    },
    {
        titulo: "Sectores solos",
        texto: "Parte el circuito en tres y los pinta en morado, verde o amarillo, como en la tele.",
        destacada: false
    },
    {
        titulo: "Sin cables",
        texto: "Imán para el salpicadero y una cinta para el casco. Sirve igual en coche que en moto.",
        destacada: false
    },
    {
        titulo: "Comparar vueltas",
        texto: "En la app pones dos vueltas una encima de otra y ves en qué metro empiezas a frenar antes.",
        destacada: false
    }
];

export const pasos = [
    { titulo: "Lo enciendes en boxes", texto: "Un botón. Busca satélites mientras te pones el casco." },
    { titulo: "Reconoce el circuito", texto: "Si está en la lista carga la meta y los sectores. Si no, los aprende en la primera vuelta." },
    { titulo: "Sales a pista", texto: "Tú conduces. Él cuenta las vueltas y te enseña el delta." },
    { titulo: "Lo revisas en el paddock", texto: "Pasas las vueltas al móvil por bluetooth y buscas dónde está la décima." }
];

// km y curvas de cada trazado
export const circuitos = [
    { nombre: "Jarama", sitio: "Madrid", km: "3,850", curvas: 13 },
    { nombre: "Montmeló", sitio: "Barcelona", km: "4,657", curvas: 14 },
    { nombre: "Jerez", sitio: "Cádiz", km: "4,428", curvas: 13 },
    { nombre: "MotorLand", sitio: "Teruel", km: "5,077", curvas: 17 },
    { nombre: "Ricardo Tormo", sitio: "Valencia", km: "4,005", curvas: 14 },
    { nombre: "Los Arcos", sitio: "Navarra", km: "3,933", curvas: 15 }
];

export const planes = [
    {
        nombre: "Rodaje",
        precio: 149,
        para: "Para tu primer track day",
        incluye: ["Cronómetro y sectores", "Los 6 circuitos cargados", "Historial de 30 días en la app"],
        destacado: false
    },
    {
        nombre: "Clasificación",
        precio: 229,
        para: "Para bajar de verdad",
        incluye: ["Todo lo de Rodaje", "Delta en directo", "Comparar vueltas sin límite", "Soporte de casco y de salpicadero"],
        destacado: true
    },
    {
        nombre: "Escudería",
        precio: 590,
        para: "Para el equipo o el club",
        incluye: ["3 aparatos", "Comparar entre pilotos", "Exportar a CSV", "Funda rígida para el paddock"],
        destacado: false
    }
];

export const preguntas = [
    {
        pregunta: "¿Vale para moto?",
        respuesta: "Sí. Con la cinta va en el casco o en la cúpula, y la pantalla se lee con la visera bajada porque los números son muy grandes."
    },
    {
        pregunta: "¿Necesito el móvil en pista?",
        respuesta: "No. Todo se calcula en el aparato. El móvil solo hace falta luego para ver las vueltas con calma."
    },
    {
        pregunta: "¿Y si llueve?",
        respuesta: "Es IP67, aguanta lluvia y polvo. Lo que no aguanta es que lo dejes en el coche al sol todo el verano."
    },
    {
        pregunta: "¿Puedo usarlo en carretera?",
        respuesta: "No lo hemos hecho para eso. Fuera de un circuito cerrado lo único que cronometra es la multa."
    }
];
