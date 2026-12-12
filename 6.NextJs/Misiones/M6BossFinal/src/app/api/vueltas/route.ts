import { NextResponse } from "next/server";
import { crearVuelta, leerVueltas, validarVuelta } from "../../../datos/vueltas";

// GET /api/vueltas -> 200 con todas las vueltas ordenadas
export async function GET() {
    return NextResponse.json(leerVueltas());
}

// POST /api/vueltas -> 201 con la vuelta creada, o 400 si los datos estan mal
export async function POST(request: Request) {
    let datos;

    // si el cuerpo no es json, request.json() lanza un error
    try {
        datos = await request.json();
    } catch {
        return NextResponse.json({ error: "El cuerpo tiene que ser JSON" }, { status: 400 });
    }

    // la validacion se hace aqui en el servidor aunque el formulario ya la haga,
    // porque cualquiera puede llamar a la api sin pasar por el formulario
    const error = validarVuelta(datos);
    if (error) {
        return NextResponse.json({ error }, { status: 400 });
    }

    const nueva = crearVuelta(datos.piloto, datos.circuito, datos.tiempo);
    return NextResponse.json(nueva, { status: 201 });
}
