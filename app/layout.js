import { SiteChrome } from "@/components/SiteChrome";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fortawesome/fontawesome-free/css/fontawesome.css";
import "@fortawesome/fontawesome-free/css/brands.css";
import "@fortawesome/fontawesome-free/css/regular.css";
import "./globals.css";

export const metadata = {
  title: "Cristian Fitata — AI Agent Architect",
  description:
    "Portafolio de Cristian Fitata. Arquitectura de agentes conversacionales, automatización enterprise, AWS y telefonía IP.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
