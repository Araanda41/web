import Contenedor from "./Contenedor.tsx";

export default function LlamadaFinal() {
    return (
        <section aria-labelledby="titulo-final" className="pb-seccion">
            <Contenedor>
                <div className="overflow-hidden rounded-tarjeta bg-tinta text-papel-claro dark:bg-papel dark:text-tinta">
                    {/* la bandera de cuadros, el color de los cuadros sale del texto con currentColor */}
                    <div className="cuadros h-8 text-papel-claro dark:text-tinta" aria-hidden="true" />

                    {/* columna en movil y fila desde md con el boton al otro lado */}
                    <div className="flex flex-col gap-8 p-8 md:flex-row md:items-end md:justify-between md:p-12">
                        <div>
                            <h2 id="titulo-final" className="font-display text-titulo font-bold uppercase">
                                Nos vemos en pista.
                            </h2>
                            <p className="mt-3 max-w-md text-papel-hondo dark:text-grava">
                                Los pedidos de esta semana llegan antes del próximo track day del Jarama.
                            </p>
                        </div>
                        <a
                            href="#planes"
                            className="flex h-13 shrink-0 items-center justify-center rounded-tarjeta bg-piano-vivo px-8 font-bold tracking-widest text-asfalto uppercase transition-colors hover:bg-papel-claro dark:bg-piano dark:text-papel-claro dark:hover:bg-tinta"
                        >
                            Reservar ahora
                        </a>
                    </div>
                </div>
            </Contenedor>
        </section>
    );
}
