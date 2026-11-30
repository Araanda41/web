import { circuitos } from "../datos/contenido.ts";
import Contenedor from "./Contenedor.tsx";
import Titular from "./Titular.tsx";

export default function Circuitos() {
    return (
        <section id="circuitos" aria-labelledby="titulo-circuitos" className="py-seccion lg:py-seccion-lg">
            {/* en lg el titulo va a la izquierda y la lista a la derecha, dos columnas de grid */}
            <Contenedor className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
                <div>
                    <Titular id="titulo-circuitos" numero="03" etiqueta="Circuitos">
                        Ya se sabe los de aquí
                    </Titular>
                    <p className="mt-6 max-w-md leading-relaxed text-grava dark:text-niebla">
                        Trae cargadas la meta y los sectores de los circuitos españoles. Si ruedas en otro, lo aprende en la primera vuelta y la segunda ya es cronometrada.
                    </p>
                </div>

                {/* grid de 1 o 2 columnas y dentro de cada fila flex para separar nombre y datos */}
                <ul className="grid content-start border-t border-papel-hondo sm:grid-cols-2 sm:gap-x-8 dark:border-asfalto-borde">
                    {circuitos.map((circuito) => (
                        <li key={circuito.nombre} className="flex items-baseline justify-between gap-4 border-b border-papel-hondo py-4 dark:border-asfalto-borde">
                            <div>
                                <p className="font-display text-2xl font-bold uppercase">{circuito.nombre}</p>
                                <p className="text-sm text-grava dark:text-niebla">{circuito.sitio}</p>
                            </div>
                            <p className="text-right font-mono text-sm tabular-nums">
                                {circuito.km} km
                                <span className="block text-grava dark:text-niebla">{circuito.curvas} curvas</span>
                            </p>
                        </li>
                    ))}
                </ul>
            </Contenedor>
        </section>
    );
}
