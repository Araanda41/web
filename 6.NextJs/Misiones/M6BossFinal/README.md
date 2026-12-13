# Misión M6: Boss Final

Web Development I.

Paddock, una app hecha con Next.js 16 y el App Router. Sigue con el tema de las otras misiones osea que tiene los pilotos de F1 de 2025 sacados de la API de Jolpica como en la M2 y la M3, y un libro de tiempos para apuntar tus vueltas del track day de la M4 con el cronómetro de la M5. Los estilos son con Tailwind v4 y la paleta de la M5.

## Cómo probarlo

```bash
npm install
npm run dev
```

Está desplegada en Vercel: <https://paddock-m6.vercel.app>

## Archivos

- src/app/: las rutas. layout.tsx es el layout raíz, pilotos/ tiene su propio layout, la lista, la ruta dinámica [slug], el error.tsx y el not-found.tsx, y tiempos/ es la página del libro de tiempos.
- src/app/api/vueltas/: mi API, route.ts con GET y POST y [id]/route.ts con GET y DELETE.
- src/components/: Cabecera, que es de servidor, y LibroTiempos, que es el único de cliente.
- src/datos/: el fetch a la API de F1, las vueltas guardadas en memoria, los circuitos y los tipos.

## Qué he tenido en cuenta

- Todo es Server Component menos LibroTiempos, que lleva 'use client' porque tiene useState, useEffect y el formulario, y error.tsx, que Next obliga a que sea de cliente.
- En la ruta /pilotos/[slug] hago await de params porque en Next 16 es una promesa. Si el piloto no existe llamo a notFound() y sale un 404.
- El fetch a la API de F1 se hace en el servidor con revalidate de una hora. Si la API falla sale el error.tsx con un botón para reintentar.
- Mi API devuelve 200 al leer, 201 al crear, 400 si los datos están mal, 404 si la vuelta no existe y 204 al borrar. La usa LibroTiempos con fetch desde la propia app.

## Uso de IA

He usado claude para que me ayudase a entender la estructura y a pasar de React con Vite de las otras misiones a Next.js, sobre todo para entender la diferencia entre Server y Client Components y cuándo hace falta 'use client', cómo funcionan las carpetas del App Router con los layouts y la ruta dinámica, y cómo hacer un Route Handler con sus códigos de estado. También para revisar que el build funcionara y que la API devolviera lo que tenía que devolver.

## Autopsia

Solo LibroTiempos es de cliente, el resto se pinta en el servidor y no manda JavaScript al navegador. Si pusiera 'use client' en el layout raíz toda la app pasaría a ser de cliente.

Las vueltas están en un array guardado en globalThis y no en un const normal porque Next empaqueta por separado las páginas y la API, y cada una tendría su propia copia. Se pierden al reiniciar el servidor porque no hay base de datos.

La lista de pilotos está en un grupo de rutas (listado) que no cambia la URL, para que su loading.tsx no envuelva también a [slug]. Si no, la ficha empezaría a enviarse antes de saber si el piloto existe y el notFound() no daría un 404 de verdad.
