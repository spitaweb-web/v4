# Spitaweb - Landing & Onboarding

Proyecto de alta conversión para infraestructura de clínicas.

## Estructura
- `/index.html`: Home Landing Page.
- `/empezar/index.html`: Onboarding + Pago.
- `/api/`: Funciones Serverless (Node.js) para MercadoPago.

## Configuración Local

1. Instalar dependencias para las funciones:
   ```bash
   npm init -y
   npm install mercadopago
   ```
   *(Nota: Asegúrate de que `node_modules` esté en la raíz si despliegas en Vercel, o dentro de api/ dependiendo de la config).*

2. Variables de Entorno (.env local o Panel de Vercel/Netlify):
   - `MP_ACCESS_TOKEN`: Token de acceso de producción (o test) de MercadoPago.
   - `BASE_URL`: URL de tu sitio (ej: https://mi-sitio.vercel.app).
   - `WEBHOOK_URL`: (Opcional) URL absoluta para notificaciones.

## Deploy en Vercel

1. Importar repositorio.
2. Configurar "Framework Preset" en **Other** (es HTML estático + API functions).
3. En Settings > Environment Variables, agregar `MP_ACCESS_TOKEN` y `BASE_URL`.
4. Deploy.

## Deploy en Netlify

1. Asegurar que existe `netlify.toml` si se requiere configuración especial de funciones, o usar la detección automática de `functions/` (puede requerir mover `/api` a `/netlify/functions` y ajustar paths en `app.js`). *Recomendado: Vercel para este setup de carpetas `/api`.*

## Testing

1. Entrar a `/`.
2. Click en "Empezar ahora".
3. Completar formulario (observar cálculo de ROI en tiempo real).
4. Click "Pagar Online".
5. Debería redirigir a MercadoPago.
   - Si falla (token inválido), aparecerá botón de WhatsApp pre-llenado.

## Personalización

- **Precios:** Editar en `index.html` (visual) y en `/api/mp/create-preference.js` (lógica).
- **WhatsApp:** Editar número en `/assets/app.js` -> `CONFIG`.
