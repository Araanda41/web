import { pasos } from "../datos/contenido.ts";
import Contenedor from "./Contenedor.tsx";
import Titular from "./Titular.tsx";

export default function ComoFunciona() {
    return (
        // banda oscura en los dos temas, en el claro es tinta y en el oscuro un asfalto mas alto para que se distinga del fondo
        <section aria-labelledby="titulo-pasos" className="bg-tinta py-seccion text-papel-claro dark:bg-asfalto-alto dark:text-papel">
            <Contenedor>
                <Titular id="titulo-pasos" numero="02" etiqueta="Cómo funciona" invertido>
                    De boxes a la bandera de cuadros
                </Titular>

                {/* flex porque los pasos van en una sola linea: en columna en movil y en fila desde md */}
                <ol className="mt-12 flex flex-col gap-8 md:flex-row md:gap-6">
                    {pasos.map((paso, i) => (
                        // la linea va a la izquierda en movil y arriba en fila, como una recta
                        <li key={paso.titulo} className="flex-1 border-l-2 border-asfalto-borde pl-5 md:border-t-2 md:border-l-0 md:pt-6 md:pl-0">
                            <span className="font-mono text-sm text-piano-vivo">Paso {i + 1}</span>
                            <h3 className="mt-2 font-display text-2xl font-bold uppercase">{paso.titulo}</h3>
                            <p className="mt-2 leading-relaxed text-niebla">{paso.texto}</p>
                        </li>
                    ))}
                </ol>
            </Contenedor>
        </section>
    );
}
