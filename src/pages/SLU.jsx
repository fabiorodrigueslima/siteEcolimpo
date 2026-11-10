import { FaTruck, FaRecycle, FaMapMarkerAlt, FaLeaf } from "react-icons/fa";
import Seo from "../components/Seo";
import { whatsappMessages, whatsappUrl } from "../data/site";
import FardosImg from "../assets/fotos/fardos-papelao.webp";

// Dias e turnos da coleta seletiva. Cada item vira uma linha da tabela
// (computador) ou um cartão (celular).
const horarios = [
    { regiao: "Jardins Mangueiral, Jardim Botânico III e Av. Marginal DF 001", frequencia: "Segunda e quinta", turno: "Manhã" },
    { regiao: "Bairros São José, São Francisco e Centro", frequencia: "Terça", turno: "Manhã" },
    { regiao: "B. Vila Nova Ruas 12 até 54, B. Bela Vista e Res. do Bosque", frequencia: "Quarta e sexta", turno: "Manhã" },
    { regiao: "Av. São Sebastião e Res. Oeste Quadras 201 até 206 e 301 até 307", frequencia: "Terça e quinta", turno: "Tarde" },
    { regiao: "Av. Comercial, B. São Bartolomeu Quadras 1 e 2, B. Tradicional, Res. Oeste Quadras 101 até 104, Ruas 12, 13, 14, 15A e 16 e Morro Azul", frequencia: "Segunda e quarta", turno: "Tarde" },
    { regiao: "Bairros São José, São Francisco e Centro", frequencia: "Sexta", turno: "Tarde" },
];

const regioes = [
    ["São Sebastião", "Atendimento com coleta seletiva e destinação correta."],
    ["Jardim Mangueiral", "Recolhimento de materiais recicláveis em áreas atendidas."],
    ["Jardim Botânico III", "Coleta seletiva para fortalecimento da reciclagem local."],
    ["Av. Marginal DF 001", "Atendimento na rota de coleta seletiva da cooperativa."],
];

const processo = [
    [FaRecycle, "Coleta", "Os materiais recicláveis são recolhidos nas regiões atendidas."],
    [FaTruck, "Transporte", "O material é levado para a cooperativa com segurança."],
    [FaLeaf, "Destinação correta", "Os recicláveis são separados e encaminhados para reaproveitamento."],
];

export default function SLU() {
    return (
        <main className="slu-page" id="conteudo">
            <Seo title="Coleta seletiva e atendimento SLU | Ecolimpo" description="Confira regiões, dias e turnos da coleta seletiva realizada pela Ecolimpo em parceria com o SLU no Distrito Federal." />

            <section className="page-title">
                <p className="eyebrow">Coleta Seletiva</p>
                <h1>Serviço de Limpeza Urbana - SLU</h1>
                <p>
                    A Cooperativa Ecolimpo atua em parceria com o Serviço de Limpeza
                    Urbana, realizando a coleta seletiva em regiões do Distrito Federal.
                </p>
            </section>

            <section className="section section-tinted" aria-labelledby="titulo-horarios">
                <div className="section-heading">
                    <p className="eyebrow">Sua atitude faz toda diferença!</p>
                    <h2 id="titulo-horarios">Atenção Jardins Mangueiral, Jardim Botânico III e São Sebastião!</h2>
                    <p><strong>Fique atento aos locais e horários da coleta seletiva.</strong></p>
                    <p>
                        Confira abaixo os dias, horários e regiões atendidas pela coleta
                        seletiva da Cooperativa Ecolimpo em parceria com o SLU. Deixe os
                        materiais recicláveis separados corretamente e disponíveis nos
                        horários indicados para facilitar a coleta.
                    </p>
                </div>

                <div className="tabela-wrapper">
                    <table className="tabela-slu">
                        <thead>
                            <tr>
                                <th scope="col">Região atendida</th>
                                <th scope="col">Frequência</th>
                                <th scope="col">Turno</th>
                            </tr>
                        </thead>
                        <tbody>
                            {horarios.map(({ regiao, frequencia, turno }) => (
                                <tr key={`${regiao}-${frequencia}-${turno}`}>
                                    <td data-label="Região atendida">{regiao}</td>
                                    <td data-label="Frequência">{frequencia}</td>
                                    <td data-label="Turno">{turno}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="section split-section">
                <div>
                    <p className="eyebrow">Parceria com o SLU</p>
                    <h2>Coleta seletiva com responsabilidade</h2>
                    <p>
                        A Cooperativa Ecolimpo possui contrato de coleta seletiva com o
                        Serviço de Limpeza Urbana - SLU.
                    </p>
                    <p>
                        Por meio dessa parceria, realizamos a coleta de materiais recicláveis,
                        contribuindo para uma cidade mais limpa, sustentável e consciente.
                    </p>
                    <p>
                        Atualmente, a cooperativa é responsável pela coleta seletiva em São
                        Sebastião, Jardim Mangueiral, Jardim Botânico III e Avenida Marginal DF 001.
                    </p>
                </div>
                <div className="card-stack">
                    <img className="foto-destaque" src={FardosImg} alt="Fardos de papelão prensado no galpão da Ecolimpo, prontos para seguir para a reciclagem" width="1200" height="675" loading="lazy" decoding="async" />
                    <article className="info-card">
                        <FaTruck aria-hidden="true" />
                        <h3>Atendimento SLU</h3>
                        <p>Coleta, transporte e encaminhamento correto dos materiais recicláveis.</p>
                    </article>
                </div>
            </section>

            <section className="section section-tinted">
                <div className="section-heading">
                    <p className="eyebrow">Locais atendidos</p>
                    <h2>Regiões de atendimento</h2>
                </div>
                <div className="card-grid card-grid-4">
                    {regioes.map(([nome, texto]) => (
                        <article className="info-card" key={nome}>
                            <FaMapMarkerAlt aria-hidden="true" />
                            <h3>{nome}</h3>
                            <p>{texto}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="section">
                <div className="card-grid">
                    {processo.map(([Icon, titulo, texto]) => (
                        <article className="info-card" key={titulo}>
                            <Icon aria-hidden="true" />
                            <h3>{titulo}</h3>
                            <p>{texto}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="final-cta">
                <div>
                    <h2>Separe seus recicláveis corretamente</h2>
                    <p>
                        A participação da comunidade é essencial para fortalecer a coleta seletiva,
                        preservar o meio ambiente e valorizar o trabalho dos cooperados.
                    </p>
                </div>
                <div className="button-row">
                    <a href={whatsappUrl(whatsappMessages.coleta)} target="_blank" rel="noopener noreferrer" className="button button-light">
                        Falar com a Ecolimpo
                    </a>
                </div>
            </section>
        </main>
    );
}
