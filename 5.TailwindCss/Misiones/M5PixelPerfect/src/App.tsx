import Cabecera from "./components/Cabecera.tsx";
import Circuitos from "./components/Circuitos.tsx";
import ComoFunciona from "./components/ComoFunciona.tsx";
import FichaTecnica from "./components/FichaTecnica.tsx";
import Funciones from "./components/Funciones.tsx";
import Portada from "./components/Portada.tsx";

export default function App() {
    return (
        <>
            <Cabecera />
            <main>
                <Portada />
                <FichaTecnica />
                <Funciones />
                {/* el piano separa las secciones como el borde de una curva */}
                <div className="piano h-2" aria-hidden="true" />
                <ComoFunciona />
                <div className="piano h-2" aria-hidden="true" />
                <Circuitos />
            </main>
        </>
    );
}
