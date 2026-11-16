import { esquemaInscrito, esquemaListaInscritos } from "./esquemas.ts";
import type { Inscripcion, Inscrito } from "./esquemas.ts";

// la url base sale del archivo .env, si no existe se usa la de jsonplaceholder
const urlApi = import.meta.env.VITE_API_URL ?? "https://jsonplaceholder.typicode.com";
const claveGuardado = "trackday-inscripciones";

// espera unos milisegundos para que se vea la carga como en un servidor
function esperar(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// jsonplaceholder no guarda nada asi que guardo los inscritos en localStorage
function leerGuardados(): unknown {
    const texto = localStorage.getItem(claveGuardado);
    if (texto === null) {
        return [];
    }
    return JSON.parse(texto);
}

// pide la lista de inscritos, si corrupto es true se mete un dato roto para probar zod
export async function pedirInscritos(corrupto: boolean): Promise<Inscrito[]> {
    await esperar(600);

    let datos = leerGuardados();
    if (corrupto && Array.isArray(datos)) {
        // dorsal como texto y email sin arroba, zod lo tiene que pillar
        datos = [...datos, { id: 0, nombre: "Dato corrupto", email: "sin-arroba", dorsal: "veintitres" }];
    }

    // no me fio de lo que llega, lo compruebo con el esquema
    const resultado = esquemaListaInscritos.safeParse(datos);
    if (!resultado.success) {
        // en la consola se ven todos los campos que han fallado
        console.error("Respuesta corrupta", resultado.error.issues);
        const primerFallo = resultado.error.issues[0];
        throw new Error(`Ha llegado un dato corrupto en ${primerFallo.path.join(".")}`);
    }
    return resultado.data;
}

// manda la inscripcion con un POST a jsonplaceholder y guarda lo que contesta
export async function crearInscrito(datos: Inscripcion): Promise<Inscrito> {
    const respuesta = await fetch(`${urlApi}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos)
    });

    // fetch no falla con un 404 o un 500, hay que mirarlo a mano
    if (!respuesta.ok) {
        throw new Error(`No se ha podido inscribir, la API ha respondido ${respuesta.status}`);
    }

    // la respuesta tambien se valida, son mis datos mas el id nuevo
    const resultado = esquemaInscrito.safeParse(await respuesta.json());
    if (!resultado.success) {
        throw new Error("La API ha contestado algo raro al inscribirte");
    }

    // jsonplaceholder siempre da el id 11 asi que le pongo yo uno que no se repita
    const inscritos = await pedirInscritos(false);
    const nuevo = { ...resultado.data, id: inscritos.length + 1 };

    localStorage.setItem(claveGuardado, JSON.stringify([...inscritos, nuevo]));
    return nuevo;
}
