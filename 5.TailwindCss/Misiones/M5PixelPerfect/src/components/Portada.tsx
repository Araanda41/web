import Contenedor from "./Contenedor.tsx";
import Cronometro from "./Cronometro.tsx";

export default function Portada() {
    return (
        <section aria-labelledby="titulo-portada" className="pt-12 pb-seccion md:pt-16 lg:pt-24">
            {/* motion-safe hace que la animacion solo salga si el usuario no ha pedido menos movimiento */}
            {/* en movil va todo en una columna y en lg el texto y el aparato se ponen lado a lado */}
            {/* uso grid porque son dos columnas con anchos distintos */}
            <Contenedor className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
                <div>
                    <p className="font-mono text-xs font-bold tracking-[0.2em] text-piano uppercase motion-safe:animate-entrada dark:text-piano-vivo">
                        {"// Cronómetro GPS para track days"}
                    </p>

                    <h1 id="titulo-portada" className="mt-5 font-display text-gigante font-bold uppercase motion-safe:animate-entrada retraso-100">
                        Cada <span className="text-piano dark:text-piano-vivo">décima</span> cuenta.
                    </h1>

                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-grava motion-safe:animate-entrada retraso-200 md:text-xl dark:text-niebla">
                        Ápice se pega al salpicadero o al casco, reconoce el circuito solo y te dice en qué curva estás perdiendo el tiempo. Sin cables, sin configurar nada y sin pagar a un ingeniero.
                    </p>

                    {/* en movil los botones van uno encima de otro y ocupan todo el ancho, desde sm en fila */}
                    <div className="mt-10 flex flex-col gap-3 motion-safe:animate-entrada retraso-300 sm:flex-row">
                        <a
                            href="#planes"
                            className="flex h-13 items-center justify-center rounded-tarjeta bg-tinta px-7 font-bold tracking-widest text-papel-claro uppercase transition-colors hover:bg-piano dark:bg-papel dark:text-asfalto dark:hover:bg-piano-vivo"
                        >
                            Reservar el mío · 149 €
                        </a>
                        <a
                            href="#funciones"
                            className="flex h-13 items-center justify-center rounded-tarjeta border-2 border-tinta px-7 font-bold tracking-widest uppercase transition-colors hover:bg-tinta hover:text-papel-claro dark:border-papel dark:hover:bg-papel dark:hover:text-asfalto"
                        >
                            Ver qué hace
                        </a>
                    </div>
                </div>

                {/* el aparato entra el ultimo */}
                <div className="motion-safe:animate-entrada retraso-500">
                    <Cronometro />
                </div>
            </Contenedor>
        </section>
    );
}
