import BotonTema from "./BotonTema.tsx";

const enlaces = [
    { href: "#funciones", texto: "Funciones" },
    { href: "#circuitos", texto: "Circuitos" },
    { href: "#planes", texto: "Precios" },
    { href: "#preguntas", texto: "Dudas" }
];

export default function Cabecera() {
    return (
        // sticky para que se quede arriba, con el fondo un poco transparente y desenfocado
        <header className="sticky top-0 z-10 border-b border-papel-hondo bg-papel/85 backdrop-blur dark:border-asfalto-borde dark:bg-asfalto/85">
            {/* flex porque es una sola fila: logo a un lado y acciones al otro */}
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
                <a href="#" className="flex items-center gap-2 font-display text-2xl font-bold tracking-wide uppercase">
                    <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
                        <path d="M4 26 16 5l12 21h-6l-6-10.5L10 26z" className="fill-tinta dark:fill-papel" />
                        <path d="M4 29h7v-2H4zm14 0h7v-2h-7z" className="fill-piano dark:fill-piano-vivo" />
                    </svg>
                    Ápice
                </a>

                {/* en movil no caben, se ven a partir de md */}
                <nav aria-label="Principal" className="hidden md:block">
                    <ul className="flex gap-8 text-sm font-semibold tracking-widest uppercase">
                        {enlaces.map((enlace) => (
                            <li key={enlace.href}>
                                <a href={enlace.href} className="text-grava transition-colors hover:text-piano dark:text-niebla dark:hover:text-piano-vivo">
                                    {enlace.texto}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-3">
                    <BotonTema />
                    {/* el boton de reservar se esconde en 360 para que no se apriete todo */}
                    <a
                        href="#planes"
                        className="hidden h-10 items-center rounded-tarjeta bg-piano px-4 text-sm font-bold tracking-widest text-papel-claro uppercase transition-colors hover:bg-tinta sm:flex dark:bg-piano-vivo dark:text-asfalto dark:hover:bg-papel"
                    >
                        Reservar
                    </a>
                </div>
            </div>
        </header>
    );
}
