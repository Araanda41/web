import { useEffect, useState } from "react";
import { formatearDelta, formatearTiempo, mejorVuelta, sectores, totalVuelta } from "../datos/tiempos.ts";

// va 4 veces mas rapido que una vuelta de verdad para no tener que esperar minuto y medio
const velocidad = 4;
// al acabar la vuelta se queda 2 segundos quieto enseniando el tiempo
const pausa = 2000;

function quiereMenosMovimiento(): boolean {
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Cronometro() {
    // si se pide menos movimiento empieza con la vuelta ya terminada y no corre
    const [ms, setMs] = useState(() => (quiereMenosMovimiento() ? totalVuelta : 0));

    useEffect(() => {
        if (quiereMenosMovimiento()) return;

        const inicio = performance.now();
        const id = setInterval(() => {
            const pasado = ((performance.now() - inicio) * velocidad) % (totalVuelta + pausa * velocidad);
            setMs(Math.min(pasado, totalVuelta));
        }, 47);

        // al desmontar se para el intervalo
        return () => clearInterval(id);
    }, []);

    // voy sumando los sectores para saber cuales estan cerrados y el delta hasta ahora
    let acumulado = 0;
    let delta = 0;
    let cerrados = 0;
    for (const sector of sectores) {
        acumulado += sector.ms;
        if (ms >= acumulado) {
            delta += sector.ms - sector.mejor;
            cerrados++;
        }
    }
    const terminada = ms >= totalVuelta;

    return (
        // la carcasa del aparato, por fuera cambia con el tema pero la pantalla siempre es oscura como la de verdad
        // role img para que el lector de pantalla no lea los numeros cambiando todo el rato
        <div
            role="img"
            aria-label={`Pantalla de Ápice con una vuelta de ${formatearTiempo(totalVuelta)} en el Jarama`}
            className="mx-auto w-full max-w-md rounded-[1.25rem] bg-tinta p-3 shadow-2xl shadow-tinta/25 ring-1 ring-tinta dark:bg-asfalto-alto dark:shadow-black/60 dark:ring-asfalto-borde"
        >
            <div className="rounded-xl bg-asfalto p-5 font-mono text-papel sm:p-6">
                <div className="flex items-center justify-between text-xs tracking-widest text-niebla uppercase">
                    <span>Jarama · V07</span>
                    <span className="flex items-center gap-2">
                        <span className={`size-2 rounded-full ${terminada ? "bg-niebla" : "bg-piano-vivo"}`} />
                        {terminada ? "Vuelta" : "En pista"}
                    </span>
                </div>

                <p className="mt-6 text-5xl font-bold tracking-tight tabular-nums sm:text-6xl">
                    {formatearTiempo(ms)}
                </p>

                <div className="mt-2 flex items-baseline justify-between text-sm">
                    <span className="text-niebla">Mejor {formatearTiempo(mejorVuelta)}</span>
                    {/* verde si vas mas rapido que tu mejor vuelta y amarillo si vas mas lento */}
                    <span className={`text-lg font-bold tabular-nums ${cerrados === 0 ? "text-niebla" : delta < 0 ? "text-verde-vivo" : "text-amarillo-vivo"}`}>
                        {cerrados === 0 ? "±0.000" : formatearDelta(delta)}
                    </span>
                </div>

                {/* grid de tres columnas iguales, una por sector */}
                <ol className="mt-6 grid grid-cols-3 gap-2">
                    {sectores.map((sector, i) => {
                        const cerrado = i < cerrados;
                        return (
                            <li key={sector.nombre} className="flex flex-col gap-2">
                                <span className={`h-1.5 rounded-full transition-colors duration-300 ${cerrado ? sector.barra : "bg-asfalto-borde"}`} />
                                <span className="text-xs text-niebla">{sector.nombre}</span>
                                <span className={`text-sm tabular-nums ${cerrado ? sector.texto : "text-niebla/50"}`}>
                                    {cerrado ? (sector.ms / 1000).toFixed(3) : "--.---"}
                                </span>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </div>
    );
}
