const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "QR Studio",
  applicationCategory: "DesignApplication",
  operatingSystem: "Web",
  description:
    "Generador de códigos QR estáticos reales, personalizados y descargables. Gratis, sin redirecciones ocultas y sin tracking.",
  creator: {
    "@type": "Person",
    name: "David Links",
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export function JsonLd() {
  return (
    <script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      type="application/ld+json"
    />
  );
}
