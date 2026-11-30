import Contenedor from "./Contenedor.tsx";

export default function Pie() {
    return (
        <footer className="border-t border-papel-hondo py-8 text-sm text-grava dark:border-asfalto-borde dark:text-niebla">
            <Contenedor>
                <p>© 2026 Ápice. Hecho en Madrid, probado en el Jarama.</p>
            </Contenedor>
        </footer>
    );
}
