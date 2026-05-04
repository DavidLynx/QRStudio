# QR Studio — Brief de Producto para Codex

## 1. Nombre del proyecto

**QR Studio**

Aplicación web de portafolio para crear códigos QR estáticos reales, visualmente personalizables, gratuitos y descargables.

El proyecto debe sentirse como una app moderna, premium, minimalista, tecnológica y de startup, no como una página web genérica.

---

## 2. Propósito principal

Crear una aplicación que permita generar códigos QR estáticos reales, sin redirecciones ocultas, sin estadísticas, sin tracking y sin dependencia de plataformas externas.

La promesa principal del producto es:

> Códigos QR estáticos reales, gratuitos, personalizables y descargables. Sin links ocultos, sin caducidad por plan y sin cobros sorpresa.

---

## 3. Enfoque del producto

QR Studio será inicialmente una app de portafolio. No tendrá monetización activa, pasarela de pago, anuncios ni planes comerciales reales en esta versión.

La app debe demostrar capacidad de diseño, desarrollo frontend, experiencia de usuario, estructura escalable y claridad de producto.

---

## 4. Tipo de QR permitido

La app se enfocará únicamente en **QRs estáticos reales**.

Esto significa:

- El destino se codifica directamente dentro del QR.
- No existe redirección intermedia.
- No hay estadísticas reales.
- No hay tracking.
- No hay edición del destino después de descargar el QR.
- El QR no depende de QR Studio para seguir funcionando.
- El QR funciona mientras el link original siga existiendo.

No se deben implementar QRs dinámicos en esta versión.

Puede existir una pequeña sección informativa o de roadmap que diga que algunas funciones avanzadas podrían explorarse en el futuro, pero sin prometer QRs dinámicos como producto activo.

---

## 5. Modelo de usuario

La app tendrá dos modos de uso:

### 5.1 Usuario anónimo

El usuario anónimo puede:

- Crear hasta 3 códigos QR.
- Personalizar los códigos.
- Descargar los códigos.
- Usar la app sin cuenta.

Limitaciones:

- No tiene historial de creaciones.
- No puede guardar configuraciones completas.
- Si cierra o recarga, solo se mantiene lo mínimo necesario según `localStorage`.

Nota: esta limitación es principalmente de experiencia de producto. Al estar basada en navegador, puede ser reiniciada si se borra el almacenamiento local.

### 5.2 Usuario con cuenta

El usuario con cuenta puede:

- Crear códigos QR indefinidamente.
- Guardar un historial local de creaciones.
- Ver una pestaña o panel de “Mis creaciones”.
- Descargar nuevamente un QR previamente creado.
- Guardar configuración completa del diseño.

El historial debe guardarse inicialmente en `localStorage` del navegador.

Importante:

- En esta versión alfa, aunque exista inicio de sesión, el historial no se sincroniza entre dispositivos.
- Si el usuario borra caché/localStorage, puede perder sus creaciones guardadas.
- La estructura del código debe quedar preparada para reemplazar `localStorage` por Supabase en el futuro.

---

## 6. Autenticación

La app debe estar pensada para permitir inicio de sesión con Google.

Para esta versión se puede construir por fases:

### Fase inicial

- Crear la estructura visual de login/perfil.
- Crear estados simulados si todavía no se conecta OAuth real.
- Dejar componentes, rutas y lógica preparados para autenticación real.

### Fase posterior

- Implementar Google Sign-In usando una solución compatible con Next.js, como NextAuth/Auth.js, Supabase Auth o similar.
- No guardar todavía la data de creaciones en base de datos.
- Mantener historial en navegador hasta una fase futura.

---

## 7. Stack técnico

El proyecto debe desarrollarse con:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Componentes reutilizables
- Estado local bien organizado
- `localStorage` para historial y límites temporales
- Librería de QR compatible con personalización visual
- Exportación PNG y, si es viable, SVG
- Deploy pensado para Vercel

No conectar Supabase en la primera versión, pero dejar la arquitectura preparada para integrarlo después.

---

## 8. Arquitectura escalable esperada

La app debe tener una estructura limpia y preparada para crecer.

Sugerencia de carpetas:

```txt
src/
  app/
    page.tsx
    layout.tsx
    dashboard/
      page.tsx
    profile/
      page.tsx
  components/
    qr/
      QRGenerator.tsx
      QRPreview.tsx
      QRControls.tsx
      QRExportButtons.tsx
      QRStylePanel.tsx
      QRLogoUploader.tsx
      QRTemplateSelector.tsx
    layout/
      AppHeader.tsx
      LanguageToggle.tsx
      AppShell.tsx
      Footer.tsx
    landing/
      HeroSection.tsx
      BenefitsSection.tsx
      HowItWorksSection.tsx
      StaticQRSection.tsx
      FAQSection.tsx
      FuturePlansSection.tsx
    dashboard/
      CreationCard.tsx
      CreationsGrid.tsx
      EmptyState.tsx
    auth/
      SignInButton.tsx
      UserMenu.tsx
  lib/
    qr/
      generateQR.ts
      exportQR.ts
      qrDefaults.ts
    storage/
      localCreations.ts
      guestLimits.ts
    auth/
      authAdapter.ts
    i18n/
      translations.ts
      useLanguage.ts
    utils/
      validators.ts
      download.ts
  types/
    qr.ts
    user.ts
    creation.ts
```

---

## 9. Funciones principales del generador

La primera versión funcional debe incluir:

### Entrada de contenido

- Campo para URL o texto.
- Validación visual de URL cuando aplique.
- Nombre del QR.
- Descripción opcional si no complica demasiado.

### Personalización visual

- Color del QR.
- Color de fondo.
- Fondo blanco.
- Fondo negro.
- Fondo transparente.
- Tamaño del QR.
- Margen.
- Nivel de corrección de error.
- Estilos de puntos si la librería lo permite.
- Estilos de esquinas/ojos si la librería lo permite.
- Marcos visuales si se implementan sin romper la escaneabilidad.
- Texto inferior opcional.
- Logo central subido por el usuario.
- Iconos prediseñados de redes sociales.

### Iconos iniciales sugeridos

- Web
- WhatsApp
- Instagram
- TikTok
- Facebook
- YouTube
- LinkedIn
- Email
- Location

Los iconos pueden implementarse con SVG inline, librerías de iconos o assets internos.

### Exportación

- Descargar PNG.
- Descargar SVG si la librería lo permite.
- Descargar nuevamente desde historial.

---

## 10. Historial de creaciones

El historial debe guardar, para usuarios con cuenta o sesión activa:

- ID local.
- Nombre del QR.
- Contenido o destino.
- Fecha de creación.
- Configuración completa del diseño.
- Tipo de logo usado.
- Icono usado, si aplica.
- Miniatura o data necesaria para reconstruir el QR.

El historial se guarda en `localStorage`.

La app debe explicar de forma clara:

> En esta versión alfa, tus creaciones se guardan en este navegador. Si borras caché o cambias de dispositivo, podrías perder el historial.

---

## 11. Idiomas

La app debe ser bilingüe:

- Español
- Inglés

Debe existir un botón visible para cambiar idioma.

El idioma puede guardarse en `localStorage`.

No se necesita una solución compleja de internacionalización al inicio, pero sí una estructura escalable tipo:

```ts
translations = {
  es: {},
  en: {}
}
```

---

## 12. Estética visual

Dirección visual:

- Minimalista premium.
- Alto componente tecnológico.
- Estilo startup.
- Interfaz limpia, moderna y funcional.
- Debe sentirse como una app, no como una landing genérica.
- Espacios amplios.
- Cards con bordes suaves.
- Controles claros.
- Panel de preview destacado.
- Microinteracciones suaves.
- Diseño responsive.

Preferencia visual:

- Fondo claro premium o modo mixto claro/oscuro.
- Opción de estética dark si no complica demasiado.
- Acentos visuales sobrios.
- Nada de publicidad, banners invasivos o estética de herramienta gratuita genérica.

---

## 13. Estructura de la página principal

La página principal debe combinar app + landing.

### Parte superior

Debe mostrar directamente la aplicación:

- Header.
- Nombre QR Studio.
- Botón de idioma.
- Botón de login/perfil.
- Generador QR.
- Vista previa.
- Panel de personalización.
- Botones de descarga.

### Parte inferior

Debe incluir bloques informativos:

1. Beneficios.
2. Cómo funciona.
3. Qué significa QR estático real.
4. Diferencia frente a plataformas con links intermedios.
5. Casos de uso.
6. Preguntas frecuentes.
7. Pequeña sección de planes o evolución futura, sin monetización activa.
8. Firma discreta de portafolio.

---

## 14. Mensajes clave de producto

La app debe comunicar:

- QR estático real.
- Sin tracking.
- Sin redirección oculta.
- Sin estadísticas falsas.
- Sin caducidad por plan.
- Gratuito.
- Personalizable.
- Descargable.
- Ideal para negocios, eventos, catálogos, portafolios y redes sociales.

Frases sugeridas:

```txt
Create static QR codes you actually own.
```

```txt
Crea códigos QR estáticos reales, sin redirecciones ocultas.
```

```txt
Your QR keeps working as long as your destination link exists.
```

```txt
Tu QR seguirá funcionando mientras el enlace de destino exista.
```

---

## 15. Marca personal / portafolio

La app puede incluir una firma discreta:

```txt
Created by David Links
```

O:

```txt
A portfolio project by David Links
```

No debe verse como una marca personal invasiva. Debe sentirse como un producto independiente.

---

## 16. Restricciones importantes

No implementar en la primera versión:

- Pagos.
- Stripe.
- Anuncios.
- QRs dinámicos reales.
- Estadísticas reales.
- Supabase conectado.
- Base de datos remota.
- Tracking.
- Redirecciones intermedias.

Sí dejar preparado para futuro:

- Adaptador de autenticación.
- Adaptador de almacenamiento.
- Tipos escalables.
- Carpeta para integración futura con Supabase.
- Componentes reutilizables.
- Dashboard simple.

---

## 17. Criterio de éxito del MVP

El MVP está completo cuando:

- El usuario puede crear un QR estático funcional.
- Puede personalizarlo visualmente.
- Puede descargarlo en PNG.
- Puede usar logo o icono central.
- Puede cambiar idioma.
- El usuario anónimo tiene límite de 3 creaciones.
- El usuario con sesión activa puede ver historial local.
- El historial permite reconstruir y descargar nuevamente el QR.
- La página se ve premium, moderna y responsive.
- El código queda organizado para escalar.

