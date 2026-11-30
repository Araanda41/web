import Contenedor from "./Contenedor.tsx";

const datos = [
    { valor: "25 Hz", texto: "GPS" },
    { valor: "±0,01 s", texto: "Precisión" },
    { valor: "9 h", texto: "Batería" },
    { valor: "86 g", texto: "Peso" },
    { valor: "2,4″", texto: "Pantalla" },
    { valor: "IP67", texto: "Lluvia y polvo" }
];

export default function FichaTecnica() {
    return (
        <section aria-label="Ficha técnica" className="border-y border-papel-hondo dark:border-asfalto-borde">
            <Contenedor>
                {/* grid de 2, 3 y 6 columnas segun el ancho */}
                {/* el gap de 1px con el fondo del color del borde hace las lineas entre celdas sin bordes a mano */}
                <dl className="grid grid-cols-2 gap-px bg-papel-hondo md:grid-cols-3 lg:grid-cols-6 dark:bg-asfalto-borde">
                    {datos.map((dato) => (
                        // flex-col-reverse para que el valor salga arriba aunque en el html el dt vaya antes
                        <div key={dato.texto} className="flex flex-col-reverse gap-1 bg-papel px-4 py-6 dark:bg-asfalto">
                            <dt className="text-xs font-semibold tracking-widest text-grava uppercase dark:text-niebla">{dato.texto}</dt>
                            <dd className="font-mono text-2xl font-bold tabular-nums">{dato.valor}</dd>
                        </div>
                    ))}
                </dl>
            </Contenedor>
        </section>
    );
}
