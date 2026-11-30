import Cabecera from "./components/Cabecera.tsx";

export default function App() {
    return (
        <>
            <Cabecera />
            <main className="mx-auto max-w-6xl px-5 py-seccion md:px-8">
                <h1 className="font-display text-gigante font-bold uppercase">Ápice</h1>
                <div className="piano mt-8 h-3" aria-hidden="true" />
            </main>
        </>
    );
}
