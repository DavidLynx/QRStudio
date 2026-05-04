# QR Studio — Guía de Trabajo para Codex / Agent Instructions

## Objetivo de esta guía

Construir QR Studio de forma ordenada, por fases, evitando gastar tokens en cambios grandes, desorganizados o repetitivos.

Codex debe avanzar paso a paso, manteniendo el proyecto limpio, funcional y fácil de escalar.

---

## Regla principal

No intentar construir toda la app en un solo prompt.

Trabajar en fases pequeñas, verificables y acumulativas.

Cada fase debe dejar el proyecto compilando y funcionando.

---

# Fase 0 — Preparación del proyecto

## Objetivo

Crear o revisar la base del proyecto Next.js.

## Tareas

1. Confirmar que el proyecto usa:
   - Next.js App Router
   - TypeScript
   - Tailwind CSS
2. Limpiar archivos innecesarios.
3. Crear estructura de carpetas escalable.
4. Crear tipos base.
5. Crear constantes iniciales.
6. Crear sistema simple de traducciones.

## Resultado esperado

Proyecto limpio, compilando y listo para construir la app.

## Prompt sugerido para Codex

```txt
Revisa la estructura actual del proyecto Next.js y prepárala para construir QR Studio.

Necesito una arquitectura limpia y escalable para una app de generación de códigos QR estáticos reales.

Crea o ajusta estas carpetas:
- components/qr
- components/layout
- components/landing
- components/dashboard
- components/auth
- lib/qr
- lib/storage
- lib/i18n
- lib/auth
- lib/utils
- types

No construyas todavía toda la interfaz. Solo deja la estructura base, tipos iniciales y utilidades vacías o mínimas para crecer ordenadamente.

Asegúrate de que el proyecto compile.
```

---

# Fase 1 — Layout base y estilo visual

## Objetivo

Crear la apariencia inicial premium, moderna y tipo app.

## Tareas

1. Crear AppShell.
2. Crear Header.
3. Agregar nombre QR Studio.
4. Agregar botón de idioma.
5. Agregar botón visual de login/perfil.
6. Crear layout responsive.
7. Definir estilo visual premium/tech/startup.

## Resultado esperado

Una pantalla inicial elegante, aunque el generador todavía no esté completo.

## Prompt sugerido para Codex

```txt
Construye el layout visual inicial de QR Studio.

La app debe sentirse moderna, premium, minimalista, tecnológica y de startup. No debe parecer una web genérica.

Incluye:
- Header con logo/nombre QR Studio
- Botón de idioma ES/EN
- Botón de Sign in / Profile visual, aunque todavía no conecte OAuth real
- Área principal tipo aplicación con dos columnas en desktop: controles a la izquierda y preview a la derecha
- Diseño responsive para móvil
- Sección inferior preparada para landing, pero todavía sin contenido extenso

No implementes todavía generación real de QR. Solo estructura visual y componentes base.

Asegúrate de que compile.
```

---

# Fase 2 — Generador QR estático funcional

## Objetivo

Implementar la generación real de QRs estáticos.

## Tareas

1. Instalar o usar una librería adecuada para QR.
2. Crear campo de contenido/URL.
3. Crear nombre del QR.
4. Renderizar preview en tiempo real.
5. Asegurar que el QR codifica directamente el texto/URL.
6. No usar redirecciones ni backend.

## Resultado esperado

El usuario puede escribir un link y ver el QR generado.

## Prompt sugerido para Codex

```txt
Implementa el generador funcional de QR Studio.

Requisitos:
- El QR debe ser estático real.
- El contenido debe codificarse directamente en el QR.
- No usar backend.
- No usar redirecciones.
- No usar tracking.
- Campo para URL o texto.
- Campo para nombre del QR.
- Preview en tiempo real.
- Mensaje visible que diga que el QR es estático real y no depende de QR Studio después de descargarlo.

Usa una librería confiable compatible con React/Next.js.

Asegúrate de que compile.
```

---

# Fase 3 — Personalización visual

## Objetivo

Agregar controles de diseño.

## Tareas

1. Color del QR.
2. Color de fondo.
3. Fondo blanco.
4. Fondo negro.
5. Fondo transparente.
6. Tamaño.
7. Margen.
8. Corrección de error.
9. Estilos de puntos si la librería lo permite.
10. Estilos de ojos/esquinas si la librería lo permite.

## Resultado esperado

El usuario puede modificar visualmente el QR desde un panel claro.

## Prompt sugerido para Codex

```txt
Agrega el panel de personalización visual para QR Studio.

Debe incluir:
- Color del QR
- Color de fondo
- Presets de fondo: blanco, negro, transparente
- Tamaño
- Margen
- Nivel de corrección de error
- Estilos de puntos si la librería lo permite
- Estilos de esquinas/ojos si la librería lo permite

Mantén la interfaz limpia, moderna y fácil de usar.

No agregues todavía logos ni historial.

Asegúrate de que compile.
```

---

# Fase 4 — Logo central e iconos de redes

## Objetivo

Permitir personalizar el centro del QR.

## Tareas

1. Subir logo PNG/SVG/JPG.
2. Mostrar logo centrado.
3. Agregar iconos prediseñados:
   - Web
   - WhatsApp
   - Instagram
   - TikTok
   - Facebook
   - YouTube
   - LinkedIn
   - Email
   - Location
4. Agregar control de tamaño del logo.
5. Agregar advertencia de escaneabilidad.
6. Recomendar corrección de error alta cuando hay logo.

## Resultado esperado

El usuario puede usar logo propio o iconos rápidos.

## Prompt sugerido para Codex

```txt
Agrega soporte para logo central e iconos prediseñados en QR Studio.

Requisitos:
- Permitir subir logo del usuario.
- Permitir seleccionar iconos prediseñados de redes/social/contacto.
- Mostrar el logo o icono en el centro del QR.
- Agregar control de tamaño del logo.
- Si el usuario usa logo, recomendar o activar nivel alto de corrección de error.
- Mostrar una advertencia si el logo puede afectar la escaneabilidad.

Mantén el diseño premium y ordenado.

Asegúrate de que compile.
```

---

# Fase 5 — Exportación PNG/SVG

## Objetivo

Permitir descargar el QR.

## Tareas

1. Descargar PNG.
2. Descargar SVG si la librería lo permite.
3. Nombrar archivo usando el nombre del QR.
4. Manejar nombres vacíos.
5. Confirmar visualmente descarga o estado.

## Resultado esperado

El usuario puede descargar el QR generado.

## Prompt sugerido para Codex

```txt
Implementa la exportación de códigos QR en QR Studio.

Requisitos:
- Botón Descargar PNG.
- Botón Descargar SVG si es viable con la librería actual.
- El archivo debe usar el nombre del QR si existe.
- Si no hay nombre, usar qr-studio-code.
- Manejar errores básicos.
- Mantener la exportación fiel al preview visual.

No agregues todavía historial ni login real.

Asegúrate de que compile.
```

---

# Fase 6 — Límite de usuario anónimo

## Objetivo

Agregar límite simple para usuarios sin sesión.

## Tareas

1. Contar creaciones/descargas del usuario anónimo en `localStorage`.
2. Permitir hasta 3 QRs sin cuenta.
3. Mostrar contador.
4. Mostrar mensaje para iniciar sesión visualmente.
5. No bloquear el desarrollo si el login aún no es real.

## Resultado esperado

El usuario anónimo ve una experiencia limitada pero usable.

## Prompt sugerido para Codex

```txt
Agrega el sistema de límite para usuario anónimo en QR Studio.

Requisitos:
- Usuario anónimo puede crear/descargar hasta 3 códigos QR.
- Guardar el contador en localStorage.
- Mostrar contador visible: por ejemplo, 1/3 creaciones gratuitas.
- Cuando llegue al límite, mostrar una card amable invitando a iniciar sesión.
- El login puede seguir siendo visual o simulado por ahora.
- No usar backend.

Asegúrate de que compile.
```

---

# Fase 7 — Historial local de creaciones

## Objetivo

Crear la pestaña “Mis creaciones”.

## Tareas

1. Crear modelo `QRCreation`.
2. Guardar creaciones en localStorage.
3. Guardar configuración completa.
4. Mostrar grid/lista de creaciones.
5. Permitir abrir una creación.
6. Permitir descargar nuevamente.
7. Permitir eliminar creación local.
8. Mostrar aviso de que el historial es local.

## Resultado esperado

El usuario con sesión activa puede ver y reutilizar creaciones locales.

## Prompt sugerido para Codex

```txt
Implementa el historial local de creaciones de QR Studio.

Requisitos:
- Crear una pestaña o sección “Mis creaciones”.
- Guardar en localStorage cada creación con:
  - id
  - nombre
  - contenido/destino
  - fecha de creación
  - configuración completa de diseño
  - logo/icono si aplica, de forma razonable
- Permitir reconstruir el QR desde una creación guardada.
- Permitir descargar nuevamente.
- Permitir eliminar una creación.
- Mostrar aviso claro: en esta versión alfa, el historial se guarda solo en este navegador.

No conectar Supabase.

Asegúrate de que compile.
```

---

# Fase 8 — Bilingüe ES/EN

## Objetivo

Agregar traducciones reales.

## Tareas

1. Crear diccionario ES/EN.
2. Crear hook o contexto de idioma.
3. Guardar idioma en localStorage.
4. Traducir UI principal.
5. Traducir landing.
6. Traducir FAQ.

## Resultado esperado

La app cambia entre español e inglés.

## Prompt sugerido para Codex

```txt
Implementa sistema bilingüe en QR Studio.

Requisitos:
- Idiomas: español e inglés.
- Botón para alternar ES/EN.
- Guardar idioma seleccionado en localStorage.
- Crear estructura de traducciones escalable.
- Traducir interfaz principal, controles del generador, botones, mensajes, historial y secciones landing.

No uses una solución excesivamente compleja.

Asegúrate de que compile.
```

---

# Fase 9 — Landing inferior

## Objetivo

Completar la parte informativa de la página.

## Tareas

1. Beneficios.
2. Cómo funciona.
3. Qué es un QR estático real.
4. Diferencia con plataformas de redirección.
5. Casos de uso.
6. Preguntas frecuentes.
7. Pequeña sección de futuro.
8. Firma discreta de portafolio.

## Resultado esperado

La página explica claramente el producto sin parecer un texto largo.

## Prompt sugerido para Codex

```txt
Construye la landing inferior de QR Studio.

Debe incluir secciones claras y visuales:
- Beneficios
- Cómo funciona
- Qué es un QR estático real
- Por qué no usamos redirecciones ocultas
- Casos de uso
- Preguntas frecuentes
- Pequeña sección de evolución futura, sin monetización activa
- Firma discreta: A portfolio project by David Links

La app debe seguir sintiéndose premium, moderna y tecnológica.

El contenido debe estar disponible en español e inglés usando el sistema de traducciones existente.

Asegúrate de que compile.
```

---

# Fase 10 — Preparación para autenticación real

## Objetivo

Dejar lista la estructura para Google Sign-In.

## Tareas

1. Crear adaptador `authAdapter`.
2. Crear tipos de usuario.
3. Crear estados de sesión.
4. Preparar componentes de SignIn/UserMenu.
5. Documentar dónde conectar NextAuth/Auth.js o Supabase Auth.
6. No romper el modo local.

## Resultado esperado

La app está lista para conectar Google login después.

## Prompt sugerido para Codex

```txt
Prepara QR Studio para autenticación real con Google en una fase futura.

Requisitos:
- Crear authAdapter con interfaz clara.
- Crear tipos de usuario.
- Separar la lógica de usuario anónimo y usuario autenticado.
- Mantener el historial en localStorage.
- Dejar comentarios claros sobre dónde conectar NextAuth/Auth.js o Supabase Auth más adelante.
- No implementar todavía OAuth real si requiere configuración externa.

Asegúrate de que compile.
```

---

# Fase 11 — Pulido final y control de calidad

## Objetivo

Revisar experiencia, diseño, responsive y errores.

## Checklist

- La app compila.
- El QR se genera correctamente.
- El QR escanea desde celular.
- El QR descargado funciona.
- El logo no rompe la lectura.
- El modo transparente funciona.
- El límite de anónimo funciona.
- El historial local funciona.
- El cambio de idioma funciona.
- La app se ve bien en móvil.
- La app se ve bien en desktop.
- No hay referencias a estadísticas reales.
- No hay promesas de QR dinámico.
- No hay monetización activa.
- No hay backend conectado.

## Prompt sugerido para Codex

```txt
Haz una revisión final de QR Studio.

Busca errores de compilación, problemas de responsive, problemas de estado, inconsistencias visuales, textos sin traducir y componentes desordenados.

No cambies la arquitectura principal sin necesidad.

Prioriza:
- estabilidad
- claridad visual
- escaneabilidad del QR
- experiencia móvil
- código limpio

Entrega una lista de cambios realizados.
```

---

# Notas importantes para Codex

1. No implementar pagos.
2. No implementar anuncios.
3. No implementar QRs dinámicos.
4. No implementar estadísticas reales.
5. No conectar Supabase todavía.
6. No prometer sincronización en la nube.
7. No guardar datos sensibles.
8. No crear una experiencia confusa entre QR estático y dinámico.
9. Priorizar claridad y honestidad del producto.
10. Mantener el proyecto listo para portafolio.

---

# Mensaje central que debe respetar toda la app

QR Studio no vende tracking ni redirecciones.

QR Studio crea códigos QR estáticos reales, bonitos, gratuitos y descargables.

El usuario debe sentir que entiende exactamente qué está generando y qué limitaciones tiene.

