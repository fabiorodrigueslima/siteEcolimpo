import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { registrarCliqueWhatsApp } from "../estatisticas";

// Liga o Vercel Web Analytics (contagem de visitas) e registra um evento
// sempre que alguém clica em qualquer link do WhatsApp do site.
export default function Estatisticas() {
  useEffect(() => {
    function aoClicar(event) {
      const link = event.target.closest?.('a[href^="https://wa.me/"]');
      if (!link) return;
      const origem = (link.getAttribute("aria-label") || link.textContent || "WhatsApp").trim().slice(0, 60);
      registrarCliqueWhatsApp(origem);
    }
    document.addEventListener("click", aoClicar);
    return () => document.removeEventListener("click", aoClicar);
  }, []);

  return <Analytics />;
}
