"use client";

// es Client Component porque usa useState, useEffect y eventos (onSubmit y onClick)
// es el unico de la app junto con error.tsx, el resto se queda en el servidor
import { useEffect, useState } from "react";
import { circuitos } from "../datos/circuitos";
import type { Vuelta } from "../datos/tipos";

export default function LibroTiempos() {
    const [vueltas, setVueltas] = useState<Vuelta[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // al montar pide las vueltas a mi propia api con GET, igual que el fetch de la M4
    useEffect(() => {
        async function cargar() {
            try {
                const respuesta = await fetch("/api/vueltas");
                if (!respuesta.ok) {
                    throw new Error();
                }
                setVueltas(await respuesta.json());
            } catch {
                setError("No se han podido cargar las vueltas");
            } finally {
                setCargando(false);
            }
        }
        cargar();
    }, []);

    // POST con los datos del formulario, si la api responde 400 enseño su mensaje
    async function apuntar(evento: React.FormEvent<HTMLFormElement>) {
        evento.preventDefault();
        const formulario = evento.currentTarget;
        const datos = Object.fromEntries(new FormData(formulario));

        const respuesta = await fetch("/api/vueltas", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos)
        });
        const cuerpo = await respuesta.json();

        if (!respuesta.ok) {
            setError(cuerpo.error);
            return;
        }
        // añado la nueva sin mutar el array y vuelvo a ordenar por tiempo
        setVueltas([...vueltas, cuerpo].sort((a, b) => a.tiempo.localeCompare(b.tiempo)));
        setError("");
        formulario.reset();
    }

    // DELETE de una vuelta, la api responde 204 si ha ido bien
    async function borrar(id: number) {
        const respuesta = await fetch(`/api/vueltas/${id}`, { method: "DELETE" });
        if (respuesta.status === 204) {
            setVueltas(vueltas.filter((v) => v.id !== id));
        } else {
            setError("Esa vuelta ya no existe");
        }
    }

    return (
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
            <form onSubmit={apuntar} className="flex flex-col gap-4 rounded-tarjeta bg-papel-claro p-6">
                <h2 className="font-display text-2xl font-bold uppercase">Nueva vuelta</h2>

                <label className="flex flex-col gap-1 text-sm font-bold">
                    Tu nombre
                    <input name="piloto" required className="rounded-tarjeta border-2 border-papel-hondo bg-papel p-2 font-normal" />
                </label>

                <label className="flex flex-col gap-1 text-sm font-bold">
                    Circuito
                    <select name="circuito" className="rounded-tarjeta border-2 border-papel-hondo bg-papel p-2 font-normal">
                        {circuitos.map((circuito) => (
                            <option key={circuito}>{circuito}</option>
                        ))}
                    </select>
                </label>

                <label className="flex flex-col gap-1 text-sm font-bold">
                    Tiempo
                    <input
                        name="tiempo"
                        required
                        placeholder="1:32.450"
                        className="rounded-tarjeta border-2 border-papel-hondo bg-papel p-2 font-mono font-normal"
                    />
                </label>

                <button type="submit" className="rounded-tarjeta bg-tinta py-3 font-bold text-papel-claro uppercase hover:bg-piano">
                    Apuntar
                </button>

                {/* role="alert" para que el lector de pantalla lea el error al aparecer */}
                {error && <p role="alert" className="text-sm font-bold text-piano">{error}</p>}
            </form>

            <div>
                {cargando && <p className="animate-pulse font-mono text-grava">Cargando vueltas…</p>}
                {!cargando && vueltas.length === 0 && <p className="text-grava">Todavía no hay vueltas, apunta la primera.</p>}

                <ol className="flex flex-col gap-2">
                    {vueltas.map((vuelta, i) => (
                        <li key={vuelta.id} className="flex items-center gap-4 rounded-tarjeta bg-papel-claro p-4">
                            {/* la primera es la vuelta rapida y va en morado, como en la tele */}
                            <span className={`w-6 font-mono font-bold ${i === 0 ? "text-morado" : ""}`}>{i + 1}</span>
                            <span className="flex-1">
                                <span className="block font-bold">{vuelta.piloto}</span>
                                <span className="text-sm text-grava">{vuelta.circuito}</span>
                            </span>
                            <span className={`font-mono text-xl font-bold ${i === 0 ? "text-morado" : ""}`}>{vuelta.tiempo}</span>
                            <button
                                type="button"
                                onClick={() => borrar(vuelta.id)}
                                className="text-sm text-grava underline hover:text-piano"
                            >
                                Borrar<span className="sr-only"> la vuelta de {vuelta.piloto}</span>
                            </button>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}
