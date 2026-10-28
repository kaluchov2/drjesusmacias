import { readFile, mkdir, writeFile } from "node:fs/promises";

// Generate a complete static English page, including SEO and accessible labels.
// Spanish is the source for shared layout, credentials and contact information.
const root = new URL("../", import.meta.url);
const source = await readFile(new URL("index.html", root), "utf8");
const translations = JSON.parse(await readFile(new URL("translations/en.json", root), "utf8"));
const unchanged = new Set([
  "ES", "EN", "Español", "English", "WhatsApp", "·", "© 2026",
  "Dr. José Jesús Macías Duvignau", "JOSE JESUS MACIAS DUVIGNAU",
  "Hospital San Ángel Inn Satélite", "Hospital San Ángel Inn Chapultepec",
  "Instituto Politécnico Nacional", "Consejo Mexicano de Ginecología y Obstetricia",
  "Aviso de Publicidad COFEPRIS:", "40+", "1986", "AAGL", "IPN",
  "895858", "3176549", "25-000021725",
  "Cto Centro Comercial 20, Cd. Satélite, 53100 Naucalpan de Juárez, Méx.",
  "Av Chapultepec 489, Juárez, Cuauhtémoc, 06600 Ciudad de México, CDMX."
]);
const normalize = (value) => value.replace(/\s+/g, " ").trim();
const translate = (value, required = false) => {
  const key = normalize(value);
  if (Object.hasOwn(translations, key)) {
    return value.replace(/\S[\s\S]*\S|\S/, translations[key].replaceAll("&", "&amp;"));
  }
  if (required && key && !unchanged.has(key)) throw new Error(`Missing English translation: ${key}`);
  return value;
};
const translateData = (value) => {
  if (typeof value === "string") return translations[normalize(value)] ?? value;
  if (Array.isArray(value)) return value.map(translateData);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, translateData(v)]));
  return value;
};

let html = source.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>|[^<]+/g, (token) => {
  if (token.startsWith('<script type="application/ld+json">')) {
    const data = JSON.parse(token.replace(/^<script[^>]*>|<\/script>$/g, ""));
    const translated = translateData(data);
    translated.url = "https://drjesusmacias.com/en/";
    return `<script type="application/ld+json">\n${JSON.stringify(translated, null, 2)}\n    </script>`;
  }
  if (/^<(script|style)\b|^<!--/.test(token)) return token;
  if (token.startsWith("<")) {
    return token.replace(/\b(alt|aria-label|content)="([^"]*)"/g, (_, name, value) => `${name}="${translate(value, name !== "content")}"`);
  }
  return translate(token, true);
});
html = html
  .replace('<html lang="es-MX">', '<html lang="en">')
  .replace('rel="canonical" href="https://drjesusmacias.com/"', 'rel="canonical" href="https://drjesusmacias.com/en/"')
  .replace('property="og:url" content="https://drjesusmacias.com/"', 'property="og:url" content="https://drjesusmacias.com/en/"')
  .replace('property="og:locale" content="es_MX"', 'property="og:locale" content="en_US"')
  .replace('property="og:locale:alternate" content="en_US"', 'property="og:locale:alternate" content="es_MX"')
  .replaceAll('href="favicon.svg"', 'href="../favicon.svg"')
  .replaceAll('href="assets/', 'href="../assets/')
  .replaceAll('src="assets/', 'src="../assets/')
  .replaceAll('url("assets/', 'url("../assets/')
  .replaceAll('hreflang="es-MX" aria-current="page"', 'hreflang="es-MX"')
  .replaceAll('hreflang="en" aria-label=', 'hreflang="en" aria-current="page" aria-label=')
  .replaceAll('Hola%2C%20quisiera%20agendar%20una%20consulta%20con%20el%20Dr.%20Mac%C3%ADas', encodeURIComponent('Hello, I would like to book an appointment with Dr. Macías'));
await mkdir(new URL("en/", root), { recursive: true });
await writeFile(new URL("en/index.html", root), html);
console.log("Generated en/index.html");
