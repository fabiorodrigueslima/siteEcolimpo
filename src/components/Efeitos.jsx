import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Elementos que entram suavemente quando aparecem na tela.
const SELETORES = [
  ".section-heading",
  ".split-section > *",
  ".info-card",
  ".process-grid li",
  ".impacto-grid li",
  ".area-list li",
  ".confirm-card",
  ".foto-destaque",
  ".foto-galeria img",
  ".tabela-wrapper",
  ".faq details",
  ".contact-form",
  ".final-cta",
].join(",");

function semMovimento() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

// Conta de 0 até o número do texto, mantendo o resto (ex.: "Mais de 1.200 casas").
function contar(elemento) {
  const original = elemento.dataset.original || elemento.textContent;
  elemento.dataset.original = original;
  const achado = original.match(/\d{1,3}(?:\.\d{3})*|\d+/);
  if (!achado) return;
  const alvo = Number(achado[0].replace(/\./g, ""));
  const antes = original.slice(0, achado.index);
  const depois = original.slice(achado.index + achado[0].length);
  elemento.setAttribute("aria-label", original);
  const duracao = 1400;
  const inicio = performance.now();
  function passo(agora) {
    const t = Math.min((agora - inicio) / duracao, 1);
    const suave = 1 - Math.pow(1 - t, 3);
    elemento.textContent = antes + Math.round(alvo * suave).toLocaleString("pt-BR") + depois;
    if (t < 1) requestAnimationFrame(passo);
    else elemento.textContent = original;
  }
  requestAnimationFrame(passo);
  // Garantia: se o navegador pausar a animação (aba em segundo plano), o número final aparece mesmo assim.
  window.setTimeout(() => { elemento.textContent = original; }, duracao + 200);
}

// Efeitos visuais do site: entrada suave ao rolar, números que contam
// e sombra no menu ao rolar. Quem pede "reduzir movimento" não vê animações.
export default function Efeitos() {
  const { pathname } = useLocation();

  useEffect(() => {
    function aoRolar() {
      document.querySelector(".navbar")?.classList.toggle("navbar-rolada", window.scrollY > 8);
    }
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => {
    if (semMovimento() || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("efeitos");

    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue;
        const el = entrada.target;
        el.classList.add("revelado");
        observador.unobserve(el);
        el.querySelectorAll("[data-contar]").forEach(contar);
        const atraso = parseFloat(el.style.transitionDelay) || 0;
        window.setTimeout(() => { el.style.transitionDelay = ""; }, atraso * 1000 + 900);
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    const espera = window.setTimeout(() => {
      document.querySelectorAll(SELETORES).forEach((el) => {
        if (el.classList.contains("revelado")) return;
        const irmaos = el.parentElement ? [...el.parentElement.children] : [];
        const posicao = Math.max(irmaos.indexOf(el), 0) % 6;
        el.style.transitionDelay = `${posicao * 0.08}s`;
        el.classList.add("revelar");
        observador.observe(el);
      });
    }, 0);

    return () => {
      window.clearTimeout(espera);
      observador.disconnect();
    };
  }, [pathname]);

  return null;
}
