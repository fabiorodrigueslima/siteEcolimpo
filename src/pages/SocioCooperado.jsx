import {
    FaHandshake,
    FaPeopleCarry,
    FaRecycle,
    FaWhatsapp,
} from "react-icons/fa";
import Seo from "../components/Seo";
import { whatsappMessages, whatsappUrl } from "../data/site";
import TriagemImg from "../assets/fotos/triagem-cooperadas.webp";

const destaques = [
    [FaHandshake, "Você se torna sócio", "Participa da cooperativa conforme estatuto, regimento e decisões de assembleia."],
    [FaPeopleCarry, "Há organização interna", "Diretoria e coordenações ajudam a conduzir escala, disciplina e produção."],
    [FaRecycle, "Há direitos e deveres", "A participação segue o estatuto, o regimento e as decisões coletivas."],
];

const etapas = [
    "Conversar com a cooperativa e conhecer a rotina de trabalho.",
    "Informar que deseja participar e esclarecer dúvidas iniciais.",
    "Confirmar diretamente com a Ecolimpo a documentação e os requisitos necessários.",
    "Aguardar o retorno da cooperativa; demonstrar interesse não garante entrada automática.",
];

const leis = [
    {
        titulo: "Lei nº 5.764/1971",
        texto: "Define a Política Nacional de Cooperativismo e o regime jurídico das sociedades cooperativas.",
        link: "https://www.planalto.gov.br/ccivil_03/leis/l5764.htm",
    },
    {
        titulo: "Lei nº 12.690/2012",
        texto: "Regula a organização e o funcionamento das cooperativas de trabalho.",
        link: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12690.htm",
    },
    {
        titulo: "Estatuto e regimento interno",
        texto: "Definem regras de admissão, responsabilidades, disciplina, assembleias e rotina da cooperativa.",
        link: "/contato",
    },
];

export default function SocioCooperado() {
    return (
        <main className="socio-page" id="conteudo">
            <Seo title="Interesse em ser sócio-cooperado | Ecolimpo" description="Entenda como demonstrar interesse em participar da Cooperativa Ecolimpo e quais informações ainda precisam ser confirmadas." />

            <section className="page-title">
                <p className="eyebrow">Trabalho cooperado</p>
                <h1>Seja nosso sócio cooperado</h1>
                <p>
                    Entenda o que significa participar de uma cooperativa e como demonstrar
                    interesse. Requisitos, documentos e disponibilidade devem ser confirmados
                    diretamente com a Ecolimpo.
                </p>
            </section>

            <section className="section split-section">
                <div>
                    <p className="eyebrow">O que é uma cooperativa</p>
                    <h2>Uma sociedade de pessoas que trabalham em cooperação</h2>
                    <p>
                        Cooperativa é uma organização formada por pessoas que se unem para
                        realizar uma atividade econômica de interesse comum. Na cooperativa, o
                        cooperado não é apenas trabalhador: ele também se torna sócio, participa
                        das decisões conforme as regras internas e assume direitos e deveres.
                    </p>
                    <p>
                        Mesmo sendo uma sociedade com gestão democrática, a rotina de trabalho
                        precisa de organização. Por isso, dentro da cooperativa existem funções,
                        coordenações, diretoria, gestão de galpão e regras de convivência para
                        garantir segurança, produtividade e responsabilidade com os contratos.
                    </p>
                </div>
                <div className="card-stack">
                    <img className="foto-destaque" src={TriagemImg} alt="Cooperadas da Ecolimpo, de luvas e máscaras, separam recicláveis na esteira do galpão" width="898" height="674" loading="lazy" decoding="async" />
                    {destaques.map(([Icon, titulo, texto]) => (
                        <article className="info-card" key={titulo}>
                            <Icon aria-hidden="true" />
                            <h3>{titulo}</h3>
                            <p>{texto}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="section section-tinted">
                <div className="section-heading">
                    <p className="eyebrow">Entrada na cooperativa</p>
                    <h2>Como demonstrar interesse</h2>
                    <p>
                        A entrada não é automática. Documentos, requisitos, disponibilidade e
                        etapas internas precisam ser confirmados diretamente com a cooperativa.
                    </p>
                </div>
                <ol className="process-grid process-grid-texto">
                    {etapas.map((etapa, index) => (
                        <li key={etapa}><span>{index + 1}</span>{etapa}</li>
                    ))}
                </ol>
            </section>

            <section className="section">
                <div className="section-heading">
                    <p className="eyebrow">Base legal</p>
                    <h2>Leis e regras cooperativistas</h2>
                </div>
                <div className="card-grid">
                    {leis.map((lei) => (
                        <a className="info-card info-card-link" href={lei.link} target={lei.link.startsWith("http") ? "_blank" : undefined} rel="noreferrer" key={lei.titulo}>
                            <h3>{lei.titulo}</h3>
                            <p>{lei.texto}</p>
                        </a>
                    ))}
                </div>
            </section>

            <section className="final-cta">
                <div>
                    <p className="eyebrow">Quer conversar com a Ecolimpo?</p>
                    <h2>Fale com a cooperativa antes de iniciar o cadastro</h2>
                    <p>
                        Tire dúvidas sobre rotina, produção, regras internas e disponibilidade
                        para novos cooperados.
                    </p>
                </div>
                <div className="button-row">
                    <a className="button button-light" href={whatsappUrl(whatsappMessages.cooperado)} target="_blank" rel="noopener noreferrer">
                        <FaWhatsapp aria-hidden="true" />
                        Falar pelo WhatsApp
                    </a>
                </div>
            </section>
        </main>
    );
}
