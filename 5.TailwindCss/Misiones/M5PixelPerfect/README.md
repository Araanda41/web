# Misión M5: Pixel Perfect

Web Development I.

Landing page de Ápice, un cronómetro GPS para track days que me he inventado. Sigue con el tema de las otras misiones, en la M4 te apuntabas a un track day en el Jarama y esto sería el aparato que te llevas. Está hecha con React, Vite y Tailwind CSS v4.

## Cómo probarlo

```bash
npm install
npm run dev
```

## Archivos

- src/styles.css: el @import "tailwindcss", el @theme con los tokens, el modo oscuro y mis utilidades piano, cuadros y retraso-*. No hay tailwind.config.js.
- src/components/: una sección por componente, más Contenedor para el ancho de la página y Titular para los títulos.
- src/datos/: los textos de la página y la vuelta de ejemplo del cronómetro.
- src/hooks/useTema.ts: pone o quita la clase dark en el html y la guarda en localStorage.

## Qué he tenido en cuenta

- He hecho la web mobile-first, haciendo primero las clases del móvil y luego sm:, md: y lg: y lo he probado en 360, 768 y 1280.
- He usado Grid cuando hay filas y columnas (portada, ficha técnica, funciones, circuitos y planes) y flex cuando va todo en una línea (cabecera, botones, pasos y pie).
- El modo oscuro va con @custom-variant y la clase dark para poder cambiarlo con el botón. Cada color tiene su pareja dark:.
- El bonus es animate-entrada, una animación con @keyframes dentro del @theme. Las cosas de la portada entran una detrás de otra con retraso-*

## Uso de IA

He usado claude para que me ayudase a entender la estructura y a pasar del css normal de las otras misiones a Tailwind, sobre todo para entender como funciona el @theme y que cada variable se convierte en clases, el @custom-variant para poder cambiar el tema con un boton y como registrar la animacion. Tambien para revisar que se viera bien en movil y el contraste de los colores.

## Autopsia

Los colores y tamaños están solo en el @theme, si cambio el rojo del piano ahí cambia en toda la página, igual que las variables de :root del M3 pero además me crea las clases.

Las clases de los sectores van escritas enteras en tiempos.ts (bg-morado-vivo y no bg-${color}) porque Tailwind solo genera las clases que encuentra escritas tal cual.

La clase dark la pone un script en el index.html antes de que cargue React, porque si la pusiera solo el hook al recargar se vería un momento la página en claro.
