import type { Metadata } from "next";
import LibroTiempos from "../../components/LibroTiempos";

export const metadata: Metadata = { title: "Mis tiempos · Paddock" };

// la pagina es Server Component: el titulo y el texto se pintan en el servidor
// solo LibroTiempos es de cliente porque tiene formulario, botones y estado
export default function Tiempos() {
    return (
        <section className="flex flex-col gap-8">
            <div className="border-b-2 border-tinta pb-4">
                <h1 className="font-display text-4xl font-bold uppercase">Mis tiempos</h1>
                <p className="mt-2 text-grava">
                    Apunta tus vueltas del track day. Se guardan en la API de la app, en /api/vueltas.
                </p>
            </div>
            <LibroTiempos />
        </section>
    );
}
