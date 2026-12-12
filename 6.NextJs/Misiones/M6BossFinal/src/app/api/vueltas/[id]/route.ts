import { NextResponse } from "next/server";
import { borrarVuelta, leerVueltas } from "../../../../datos/vueltas";

// en next 16 params es una promesa, hay que hacer await
type Contexto = { params: Promise<{ id: string }> };

// GET /api/vueltas/3 -> 200 con la vuelta o 404 si no existe
export async function GET(_request: Request, { params }: Contexto) {
    const { id } = await params;
    const vuelta = leerVueltas().find((v) => v.id === Number(id));

    if (!vuelta) {
        return NextResponse.json({ error: "No existe esa vuelta" }, { status: 404 });
    }
    return NextResponse.json(vuelta);
}

// DELETE /api/vueltas/3 -> 204 sin cuerpo si se ha borrado o 404 si no existe
export async function DELETE(_request: Request, { params }: Contexto) {
    const { id } = await params;

    if (!borrarVuelta(Number(id))) {
        return NextResponse.json({ error: "No existe esa vuelta" }, { status: 404 });
    }
    // 204 significa que ha ido bien pero no hay nada que devolver
    return new Response(null, { status: 204 });
}
