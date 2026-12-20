# Portal institucional M01

Adaptación de landing_institucional_.html a React, TypeScript, CSS y Lucide React. Mantiene rutas existentes y tema global. El logo sigue siendo public/images/brand/logo_institucion.png. Se conservan literalmente los cuatro enlaces de imágenes externos del HTML (banner y tres cursos, reutilizando danza en noticias). No se requiere descargar imágenes nuevas; si un enlace falla, Photo muestra la alternativa institucional.

Los datos del prototipo viven en src/ccdb/landing-content.ts y se identifican como demostrativos. Fechas, cupos, precios, noticias, testimonios y aliados requieren aprobación antes de producción. No se muestran los números ni dirección de ejemplo como contactos oficiales. Las acciones de postulación e inscripción no realizan operaciones de backend; los detalles explican que están pendientes. Se reutilizan registro y login reales. Las redes sociales sin URL válida no se presentan como enlaces.

Validación pendiente: pnpm run build, revisar 1440/834/390 px, los dos temas, menú, anclas, rutas, carga remota de imágenes y navegación hacia registro/login. No se ha ejecutado compilación local. El futuro CMS sustituirá los datos estáticos por contenido publicado y validado.
