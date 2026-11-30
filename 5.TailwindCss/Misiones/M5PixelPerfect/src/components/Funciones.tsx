import { funciones } from "../datos/contenido.ts";
import Contenedor from "./Contenedor.tsx";
import Titular from "./Titular.tsx";

export default function Funciones() {
    return (
        <section id="funciones" aria-labelledby="titulo-funciones" className="py-seccion lg:py-seccion-lg">
            <Contenedor>
                <Titular id="titulo-funciones" numero="01" etiqueta="Funciones">
                    Lo que hace un ingeniero de pista, en 86 gramos
                </Titular>

                {/* grid porque son tarjetas en filas y columnas: 1 en movil, 2 en sm y 3 en lg */}
                <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {funciones.map((funcion, i) => (
                        <li
                            key={funcion.titulo}
                            // la destacada ocupa dos columnas para que no sean todas iguales
                            className={`flex flex-col rounded-tarjeta border p-6 md:p-8 ${
                                funcion.destacada
                                    ? "border-tinta bg-tinta text-papel-claro sm:col-span-2 dark:border-piano-vivo dark:bg-asfalto-alto dark:text-papel"
                                    : "border-papel-hondo bg-papel-claro dark:border-asfalto-borde dark:bg-asfalto-alto"
                            }`}
                        >
                            <span className={`font-mono text-sm font-bold ${funcion.destacada ? "text-piano-vivo" : "text-piano dark:text-piano-vivo"}`}>
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <h3 className="mt-6 font-display text-3xl font-bold uppercase">{funcion.titulo}</h3>
                            <p className={`mt-3 leading-relaxed ${funcion.destacada ? "max-w-lg text-lg text-papel-hondo dark:text-niebla" : "text-grava dark:text-niebla"}`}>
                                {funcion.texto}
                            </p>

                            {/* en la destacada pinto una barra de delta de ejemplo, empujada abajo con mt-auto */}
                            {funcion.destacada && (
                                <div className="mt-auto flex items-center gap-4 pt-8 font-mono" aria-hidden="true">
                                    <span className="text-2xl font-bold text-verde-vivo">-0.152</span>
                                    <span className="flex h-2 flex-1 overflow-hidden rounded-full bg-asfalto-borde">
                                        <span className="w-3/5 bg-verde-vivo" />
                                    </span>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            </Contenedor>
        </section>
    );
}
