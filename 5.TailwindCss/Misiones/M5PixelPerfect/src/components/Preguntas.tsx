import { preguntas } from "../datos/contenido.ts";
import Contenedor from "./Contenedor.tsx";
import Titular from "./Titular.tsx";

export default function Preguntas() {
    return (
        <section id="preguntas" aria-labelledby="titulo-preguntas" className="py-seccion lg:py-seccion-lg">
            <Contenedor className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
                <Titular id="titulo-preguntas" numero="05" etiqueta="Dudas">
                    Lo que nos preguntan en el paddock
                </Titular>

                {/* details hace de acordeon sin nada de javascript */}
                <div className="border-t border-papel-hondo dark:border-asfalto-borde">
                    {preguntas.map((item) => (
                        // group para que el + gire cuando el details esta abierto
                        <details key={item.pregunta} className="group border-b border-papel-hondo dark:border-asfalto-borde">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-xl font-bold uppercase marker:hidden focus-visible:outline-2 focus-visible:outline-piano dark:focus-visible:outline-piano-vivo [&::-webkit-details-marker]:hidden">
                                {item.pregunta}
                                <span className="font-mono text-2xl text-piano transition-transform group-open:rotate-45 dark:text-piano-vivo" aria-hidden="true">
                                    +
                                </span>
                            </summary>
                            <p className="max-w-prose pb-6 leading-relaxed text-grava dark:text-niebla">{item.respuesta}</p>
                        </details>
                    ))}
                </div>
            </Contenedor>
        </section>
    );
}
