# M01 — Frontend inicial (fases 6 y 7)
Rama feat/m01-frontend. Identidad CCDB: #0A2240, #E11345, #C20F3B, #FAF9F8, #FFFFFF, #EFEFEF, #1C1F24, #5A6270, #15803D, #B45309. Oswald, Inter y Alex Brush mediante Google Fonts con fallback local; autoalojar fuentes antes de producción si se requiere funcionamiento offline. Logo /images/brand/logo_institucion.png (archivo oficial no proporcionado, texto alternativo visible si falta). Fotos en public/images; solo medios públicos. CMS futuro sustituirá referencias mediante API.

## Desarrollo local
Copiar .env.example a .env.local. Frontend http://localhost:5173 y API http://localhost:3000. Backend FRONTEND_URL=http://localhost:5173. Mantener las demás variables y claves existentes. No alternar localhost y 127.0.0.1. VITE_GOOGLE_CLIENT_ID público opcional; mismo GOOGLE_CLIENT_ID del backend. No poner contraseñas o secretos JWT en variables VITE.
pnpm install --frozen-lockfile
pnpm run build
pnpm run dev

## Alcance y límites
Portal público, acceso, registro, OTP, recuperación, MFA manual y códigos de recuperación, sesiones, navegación por permisos efectivos, perfil, expediente, administración, catálogos, organigrama tabular, documentos, familia e instituciones mediante componentes compartidos. Algunas operaciones requieren ingresar UUID desde los listados; no son selectores finales. No se han implementado todos los 80 diseños de alta fidelidad individualmente. Cursos, convocatorias, publicaciones, auditoría consultable y futuros informes son referencias no operativas; no inventar datos. MFA con QR local pendiente (no enviar secreto a servicio externo). Google requiere configuración y prueba real; segundo factor de Google pendiente. No se ha ejecutado compilación, lint, ni pruebas en navegador. La integración backend se valida localmente antes de fusionar. No usar datos sensibles reales. No se modificó backend ni producción.

La renovación automática se realiza al recibir 401 en lecturas autenticadas; las mutaciones no se reintentan automáticamente para evitar repetir operaciones con efectos. Si una mutación falla por sesión vencida, actualizar primero el panel y volver a confirmar. La coordinación de renovación entre pestañas y las pruebas de sesión concurrente quedan pendientes.
