import type { Metadata } from "next";
import Cabecera from "../components/Cabecera";
import "./globals.css";

// metadata estatica para toda la app, las paginas de cada piloto la cambian con generateMetadata
export const metadata: Metadata = {
    title: "Paddock · M6",
    description: "Pilotos de F1 de la temporada 2025 y tu libro de tiempos del track day"
};

// layout raiz: el html, el body y la cabecera que se ven en todas las paginas
// es Server Component, no lleva 'use client' porque no tiene nada interactivo
export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="es">
            <body className="flex min-h-screen flex-col bg-papel font-sans text-tinta">
                <Cabecera />
                <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">{children}</main>
                <div className="piano h-2" aria-hidden="true" />
                <footer className="bg-tinta px-4 py-6 text-center text-sm text-papel-hondo">
                    Datos de F1 de la API de Jolpica · Misión M6 de Web Development I
                </footer>
            </body>
        </html>
    );
}
