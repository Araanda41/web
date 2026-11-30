import { planes } from "../datos/contenido.ts";
import Contenedor from "./Contenedor.tsx";
import Titular from "./Titular.tsx";

export default function Planes() {
    return (
        <section id="planes" aria-labelledby="titulo-planes" className="bg-papel-hondo/40 py-seccion lg:py-seccion-lg dark:bg-asfalto-alto/50">
            <Contenedor>
                <Titular id="titulo-planes" numero="04" etiqueta="Precios">
                    Elige con cuántas décimas te quedas
                </Titular>

                {/* grid de tres columnas desde md, en movil una debajo de otra */}
                <ul className="mt-12 grid gap-4 md:grid-cols-3">
                    {planes.map((plan) => (
                        // cada tarjeta es flex en columna para que el boton quede abajo del todo con mt-auto
                        // asi los botones de las tres quedan alineados aunque tengan distinto numero de cosas
                        <li
                            key={plan.nombre}
                            className={`flex flex-col rounded-tarjeta bg-papel-claro p-6 lg:p-8 dark:bg-asfalto ${
                                plan.destacado
                                    ? "border-2 border-piano dark:border-piano-vivo"
                                    : "border border-papel-hondo dark:border-asfalto-borde"
                            }`}
                        >
                            <div className="flex items-center justify-between gap-2">
                                <h3 className="font-display text-2xl font-bold uppercase">{plan.nombre}</h3>
                                {plan.destacado && (
                                    <span className="rounded-tarjeta bg-morado px-2 py-1 font-mono text-[0.6875rem] font-bold text-papel-claro uppercase dark:bg-morado-vivo dark:text-asfalto">
                                        Récord
                                    </span>
                                )}
                            </div>
                            <p className="mt-1 text-sm text-grava dark:text-niebla">{plan.para}</p>

                            <p className="mt-6 font-mono text-5xl font-bold tabular-nums">
                                {plan.precio}
                                <span className="ml-1 text-2xl">€</span>
                            </p>

                            <ul className="mt-6 mb-8 flex flex-col gap-3 text-sm">
                                {plan.incluye.map((cosa) => (
                                    <li key={cosa} className="flex gap-3">
                                        <span className="mt-1.5 size-2 shrink-0 bg-verde dark:bg-verde-vivo" aria-hidden="true" />
                                        {cosa}
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="#preguntas"
                                className={`mt-auto flex h-12 items-center justify-center rounded-tarjeta font-bold tracking-widest uppercase transition-colors ${
                                    plan.destacado
                                        ? "bg-piano text-papel-claro hover:bg-tinta dark:bg-piano-vivo dark:text-asfalto dark:hover:bg-papel"
                                        : "border-2 border-tinta hover:bg-tinta hover:text-papel-claro dark:border-papel dark:hover:bg-papel dark:hover:text-asfalto"
                                }`}
                            >
                                Lo quiero
                                <span className="sr-only"> en el plan {plan.nombre}</span>
                            </a>
                        </li>
                    ))}
                </ul>
                <p className="mt-6 text-sm text-grava dark:text-niebla">IVA incluido. Envío en 48 h a península y Baleares.</p>
            </Contenedor>
        </section>
    );
}
