export const faqItems = {
  es: [
    {
      id: "expiration",
      question: "¿Los códigos QR creados en QR Studio expiran?",
      answer:
        "No por parte de QR Studio. Los QRs son estáticos reales, así que el contenido queda codificado directamente dentro del código. Mientras el enlace o contenido original siga existiendo y el QR sea legible, seguirá funcionando.",
    },
    {
      id: "redirects",
      question: "¿QR Studio usa redirecciones ocultas?",
      answer:
        "No. QR Studio no crea enlaces intermedios ni slugs de redirección. El QR apunta directamente al contenido que usted escribe o pega.",
    },
    {
      id: "edit-destination",
      question: "¿Puedo editar el destino del QR después de descargarlo?",
      answer:
        "No. Esa es una característica de los QRs dinámicos. QR Studio se enfoca en QRs estáticos reales, por lo que si necesita cambiar el destino debe generar un nuevo QR.",
    },
    {
      id: "analytics",
      question: "¿QR Studio mide escaneos o tiene estadísticas?",
      answer:
        "No. QR Studio no mide escaneos, no guarda analytics y no rastrea el uso del QR. Esa decisión hace parte de la promesa de transparencia de esta versión.",
    },
    {
      id: "history-purpose",
      question: "¿Por qué existe un historial si los QRs son estáticos?",
      answer:
        "El historial sirve para recuperar la configuración visual de sus creaciones desde el mismo navegador, volver a cargarlas y descargarlas de nuevo. No significa que el QR sea dinámico ni editable después de impreso.",
    },
    {
      id: "history-storage",
      question: "¿Dónde se guarda mi historial?",
      answer:
        "En esta versión alfa, el historial se guarda únicamente en el navegador mediante localStorage. Si borra la caché, cambia de navegador o usa otro dispositivo, puede perderlo.",
    },
    {
      id: "account",
      question: "¿Necesito crear una cuenta?",
      answer:
        "No para generar QRs básicos. La experiencia de perfil local permite guardar más cómodamente el historial en este navegador, pero no se conecta todavía con Google ni sincroniza datos en la nube.",
    },
    {
      id: "google",
      question: "¿El botón de Google funciona?",
      answer:
        "No todavía. En esta versión alfa puede existir como función visual o futura, pero la autenticación real con Google no está conectada.",
    },
    {
      id: "commercial-use",
      question: "¿Puedo usar estos QRs en piezas comerciales?",
      answer:
        "Sí, puede usarlos en materiales digitales o impresos. Recuerde probar siempre el QR antes de imprimirlo en gran cantidad.",
    },
    {
      id: "dead-link",
      question: "¿Qué pasa si el enlace que puse deja de funcionar?",
      answer:
        "El QR seguirá apuntando al mismo enlace, pero si esa página fue eliminada o cambió, el usuario no podrá acceder correctamente. Por eso conviene usar enlaces estables.",
    },
    {
      id: "static-dynamic",
      question: "¿Cuál es la diferencia entre QR estático y QR dinámico?",
      answer:
        "Un QR estático guarda el contenido directamente dentro del código. Un QR dinámico suele apuntar a un enlace intermedio que permite cambiar el destino y medir escaneos. QR Studio se enfoca en QRs estáticos.",
    },
    {
      id: "why-no-analytics",
      question: "¿Por qué QR Studio no ofrece estadísticas?",
      answer:
        "Porque para medir escaneos se necesita una redirección intermedia o infraestructura de tracking. Esta versión prioriza independencia, claridad y simplicidad.",
    },
    {
      id: "logo",
      question: "¿Puedo subir un logo?",
      answer:
        "Sí. Use imágenes claras y pruebe siempre el QR antes de imprimir, especialmente si el logo es grande o el contraste es bajo.",
    },
    {
      id: "format",
      question: "¿Qué formato puedo descargar?",
      answer:
        "En esta versión se prioriza PNG. La exportación SVG puede estar preparada como función futura si todavía no está implementada.",
    },
    {
      id: "commercial-app",
      question: "¿QR Studio es una app comercial?",
      answer:
        "No en esta versión. QR Studio fue creada como proyecto de portafolio para demostrar diseño de producto, arquitectura frontend, generación QR, persistencia local y experiencia bilingüe.",
    },
  ],
  en: [
    {
      id: "expiration",
      question: "Do QR codes created with QR Studio expire?",
      answer:
        "Not because of QR Studio. The QRs are real static codes, so the content is encoded directly inside the code. As long as the original link or content remains available and the QR stays readable, it will keep working.",
    },
    {
      id: "redirects",
      question: "Does QR Studio use hidden redirects?",
      answer:
        "No. QR Studio does not create intermediate links or redirect slugs. The QR points directly to the content you type or paste.",
    },
    {
      id: "edit-destination",
      question: "Can I edit the QR destination after downloading it?",
      answer:
        "No. That is a dynamic QR feature. QR Studio focuses on real static QRs, so if you need to change the destination, you should generate a new QR.",
    },
    {
      id: "analytics",
      question: "Does QR Studio track scans or provide analytics?",
      answer:
        "No. QR Studio does not measure scans, store analytics or track QR usage. This is part of the transparency promise of this version.",
    },
    {
      id: "history-purpose",
      question: "Why is there a history if the QRs are static?",
      answer:
        "The history lets you recover the visual configuration of your creations from the same browser, load them again and download them later. It does not mean the QR is dynamic or editable after printing.",
    },
    {
      id: "history-storage",
      question: "Where is my history stored?",
      answer:
        "In this alpha version, history is stored only in the browser using localStorage. If you clear cache, switch browsers or use another device, it may be lost.",
    },
    {
      id: "account",
      question: "Do I need to create an account?",
      answer:
        "Not for basic QR generation. The local profile experience helps you manage history in this browser, but it does not connect to Google yet or sync data to the cloud.",
    },
    {
      id: "google",
      question: "Does the Google button work?",
      answer:
        "Not yet. In this alpha version it may exist as a visual or future feature, but real Google authentication is not connected.",
    },
    {
      id: "commercial-use",
      question: "Can I use these QRs in commercial materials?",
      answer:
        "Yes, you can use them in digital or printed materials. Always test the QR before printing it in large quantities.",
    },
    {
      id: "dead-link",
      question: "What happens if the link I used stops working?",
      answer:
        "The QR will still point to the same link, but if that page was deleted or changed, users may not access it correctly. Stable links are recommended.",
    },
    {
      id: "static-dynamic",
      question: "What is the difference between static and dynamic QR?",
      answer:
        "A static QR stores the content directly inside the code. A dynamic QR usually points to an intermediate link that allows destination changes and scan analytics. QR Studio focuses on static QRs.",
    },
    {
      id: "why-no-analytics",
      question: "Why does QR Studio not offer analytics?",
      answer:
        "Because scan analytics require an intermediate redirect or tracking infrastructure. This version prioritizes independence, clarity and simplicity.",
    },
    {
      id: "logo",
      question: "Can I upload a logo?",
      answer:
        "Yes. Use clear images and always test the QR before printing, especially if the logo is large or the contrast is low.",
    },
    {
      id: "format",
      question: "Which format can I download?",
      answer:
        "This version prioritizes PNG. SVG export may be prepared as a future feature if it is not implemented yet.",
    },
    {
      id: "commercial-app",
      question: "Is QR Studio a commercial app?",
      answer:
        "Not in this version. QR Studio was created as a portfolio project to demonstrate product design, frontend architecture, QR generation, local persistence and bilingual experience.",
    },
  ],
} as const;
