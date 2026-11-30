import { useEffect, useState } from "react";

// el script del index.html ya pone la clase dark antes de pintar
// aqui solo leo lo que haya puesto para empezar igual
function temaInicial(): boolean {
    return document.documentElement.classList.contains("dark");
}

export function useTema() {
    const [oscuro, setOscuro] = useState(temaInicial);

    // cada vez que cambia pongo o quito la clase y lo guardo para la proxima visita
    useEffect(() => {
        document.documentElement.classList.toggle("dark", oscuro);
        localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
    }, [oscuro]);

    function alternar() {
        setOscuro((actual) => !actual);
    }

    return { oscuro, alternar };
}
