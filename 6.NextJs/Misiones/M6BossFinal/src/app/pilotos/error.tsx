"use client";

// error.tsx siempre es Client Component porque tiene un boton con onClick
// recoge el error que lanza pedir() en f1.ts si la api falla, en la lista y en el detalle
export default function ErrorPilotos({ error, retry }: { error: Error; retry: () => void }) {
    return (
        <section className="flex flex-col items-start gap-4 rounded-tarjeta border-2 border-piano bg-papel-claro p-6">
            <h2 className="font-display text-2xl font-bold text-piano uppercase">Bandera roja</h2>
            <p>No se han podido cargar los pilotos. {error.message}</p>
            {/* retry vuelve a pedir los datos al servidor, reset solo volveria a pintar */}
            <button
                type="button"
                onClick={retry}
                className="rounded-tarjeta bg-tinta px-4 py-2 font-bold text-papel-claro uppercase hover:bg-piano"
            >
                Reintentar
            </button>
        </section>
    );
}
