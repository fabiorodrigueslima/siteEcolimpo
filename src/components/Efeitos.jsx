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

    function mostrar(el) {
      if (el.classList.contains("revelado")) return;
      el.classList.add("revelado");
      observador.unobserve(el);
      el.querySelectorAll("[data-contar]").forEach(contar);
      const atraso = parseFloat(el.style.transitionDelay) || 0;
      window.setTimeout(() => { el.style.transitionDelay = ""; }, atraso * 1000 + 900);
    }

    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (entrada.isIntersecting) mostrar(entrada.target);
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    // Garantia: com rolagem rápida, pulo por link (#) ou tecla End, o observador
    // pode "pular" alguns elementos. Tudo o que já chegou à tela ou ficou para trás
    // é mostrado na hora, para nada ficar escondido.
    let agendado = false;
    function mostrarPassados() {
      agendado = false;
      document.querySelectorAll(".revelar:not(.revelado)").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) mostrar(el);
      });
    }
    function aoRolar() {
      if (agendado) return;
      agendado = true;
      window.setTimeout(mostrarPassados, 80);
    }
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar, { passive: true });

    const espera = window.setTimeout(() => {
      document.querySelectorAll(SELETORES).forEach((el) => {
        if (el.classList.contains("revelado")) return;
        const irmaos = el.parentElement ? [...el.parentElement.children] : [];
        const posicao = Math.max(irmaos.indexOf(el), 0) % 6;
        el.style.transitionDelay = `${posicao * 0.08}s`;
        el.classList.add("revelar");
        observador.observe(el);
      });
      aoRolar();
    }, 0);
    // Verifica de novo logo depois de abrir: o pulo para um link (#) acontece depois da montagem.
    const checagens = [400, 1200].map((ms) => window.setTimeout(mostrarPassados, ms));

    return () => {
      window.clearTimeout(espera);
      checagens.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
      observador.disconnect();
    };
  }, [pathname]);

  return null;
}
