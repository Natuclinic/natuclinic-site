import React, { useEffect, useRef } from 'react';
import Unicon from '../components/Unicon';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PrivacyPolicy = ({ goBack }) => {
    const containerRef = useRef(null);

    useEffect(() => {
        // Prevent indexing of this page
        const meta = document.createElement('meta');
        meta.name = "robots";
        meta.content = "noindex";
        document.head.appendChild(meta);

        const ctx = gsap.context(() => {
            gsap.from(".policy-section", {
                scrollTrigger: {
                    trigger: ".policy-content",
                    start: "top 80%",
                },
                y: 30,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power2.out"
            });
        }, containerRef);
        return () => {
            ctx.revert();
            document.head.removeChild(meta);
        };
    }, []);

    const sections = [
        {
            title: "Identificação do Controlador",
            content: "Instituto Natuclinic, inscrito no CNPJ sob o nº 28.427.967/0001-73, com sede em Taguatinga/DF, é o controlador responsável pelo tratamento dos dados pessoais coletados por meio deste site. Para o Instituto Natuclinic, a privacidade e a segurança dos seus dados pessoais são fundamentais. Esta Política de Privacidade explica como coletamos, usamos, compartilhamos e protegemos suas informações quando você utiliza nosso site e serviços de estética e nutrição ortomolecular."
        },
        {
            title: "Quais dados coletamos?",
            content: "Coletamos dados que você nos fornece diretamente ao preencher formulários em nosso site, como: nome completo, número de telefone/WhatsApp e informações básicas sobre seu interesse em nossos protocolos. Também podemos coletar automaticamente dados de navegação como endereço IP, tipo de dispositivo, páginas visitadas e origem do acesso, por meio de ferramentas de análise."
        },
        {
            title: "Base Legal do Tratamento",
            content: "O tratamento dos seus dados pessoais é realizado com fundamento nas seguintes bases legais previstas no Art. 7º da LGPD: (I) Consentimento — quando você preenche um formulário e autoriza o contato; (V) Execução de contrato — para agendamento e prestação dos serviços solicitados; (IX) Legítimo interesse — para melhorias no site, segurança e comunicações institucionais, sempre respeitando seus direitos fundamentais."
        },
        {
            title: "Finalidade do tratamento",
            content: "Seus dados são utilizados para: identificar e entrar em contato com você; enviar informações sobre protocolos e serviços solicitados; agendar avaliações personalizadas; enviar conteúdos educativos e comunicações de marketing (somente mediante autorização); e melhorar a experiência de navegação no site."
        },
        {
            title: "Cookies e Tecnologias de Rastreamento",
            content: "Nosso site utiliza cookies e tecnologias similares, incluindo o Google Tag Manager (para gerenciamento de tags), Google Analytics (para análise de tráfego) e pixels de rastreamento de plataformas de publicidade. Essas ferramentas nos ajudam a entender como os visitantes utilizam o site e a otimizar nossas campanhas. Você pode gerenciar ou recusar o uso de cookies nas configurações do seu navegador. A recusa de cookies não essenciais não impede o uso do site."
        },
        {
            title: "Compartilhamento de Dados",
            content: "O Instituto Natuclinic não comercializa seus dados pessoais. Podemos compartilhar informações com prestadores de serviços de tecnologia que nos auxiliam na operação do site e gestão de atendimentos (como plataformas de CRM, hospedagem e comunicação), sempre sob rigorosos contratos de confidencialidade e em conformidade com a LGPD."
        },
        {
            id: "atendimento-whatsapp",
            title: "Atendimento pelo WhatsApp",
            content: "Quando você conversa com a Natuclinic pelo WhatsApp, usamos a plataforma WhatsApp Business, da Meta. As mensagens, fotos, áudios e arquivos que você nos envia, junto com seu nome de perfil e número de telefone, ficam guardados no nosso sistema interno de atendimento (CRM). Usamos essas informações apenas para responder suas dúvidas, enviar orçamentos, agendar e acompanhar seu atendimento. As mensagens passam pelos servidores da Meta, conforme os termos do próprio WhatsApp."
        },
        {
            id: "assistente-virtual",
            title: "Assistente virtual com inteligência artificial",
            content: "Parte das respostas no WhatsApp pode ser feita por uma assistente virtual com inteligência artificial, que tira dúvidas iniciais sobre nossos serviços e ajuda a encaminhar o agendamento. Para gerar as respostas, o texto da conversa é processado por um provedor de inteligência artificial contratado (Google Gemini), apenas para essa finalidade. A assistente não faz diagnóstico nem decide tratamentos: isso é sempre feito pela nossa equipe. A qualquer momento você pode pedir para falar com uma pessoa da equipe, e o atendimento passa para um humano."
        },
        {
            id: "mensagens-whatsapp",
            title: "Mensagens que enviamos e como parar de recebê-las",
            content: "Depois que você entra em contato, podemos enviar mensagens sobre o seu atendimento, lembretes e, com a sua autorização, novidades e condições especiais. Para deixar de receber mensagens automáticas e de campanhas, toque no botão \"Parar de receber mensagens\" ou responda \"PARAR\". Seu pedido é registrado na hora, e nossa equipe continua disponível caso você mesmo nos chame."
        },
        {
            id: "anuncios-meta",
            title: "Anúncios no Facebook e Instagram",
            content: "Se você chegou até nós por um anúncio no Facebook ou no Instagram, informamos à Meta que o contato aconteceu e, quando houver, o valor do serviço contratado, para medir o resultado das nossas campanhas. Nesse envio, telefone e e-mail seguem criptografados (em formato hash). Nunca enviamos à Meta o conteúdo das conversas nem informações sobre sua saúde ou sobre o procedimento realizado."
        },
        {
            id: "exclusao-de-dados",
            title: "Como solicitar a exclusão dos seus dados",
            content: "Você pode pedir a exclusão dos seus dados pessoais, inclusive das conversas de WhatsApp guardadas no nosso sistema, de duas formas: (1) enviando a mensagem \"Quero excluir meus dados\" pelo WhatsApp (61) 98258-2150, a partir do mesmo número usado nas conversas; ou (2) enviando um e-mail para contato@natuclinic.com.br com seu nome completo e o número de telefone usado no contato. Confirmamos o pedido e concluímos a exclusão em até 15 dias. Ficam guardados apenas os registros que a lei nos obriga a manter, como o prontuário de quem realizou atendimento clínico, que deve ser mantido por no mínimo 20 anos (Lei nº 13.787/2018). As mensagens que já estão no seu próprio aparelho não são afetadas, e você pode apagá-las direto no WhatsApp."
        },
        {
            title: "Prazo de Retenção",
            content: "Seus dados pessoais são armazenados pelo tempo necessário para cumprir as finalidades descritas nesta política ou enquanto houver obrigação legal que exija sua manutenção. Após esse prazo, os dados são eliminados de forma segura ou anonimizados. Você pode solicitar a exclusão antecipada dos seus dados a qualquer momento, ressalvadas as hipóteses legais de retenção."
        },
        {
            title: "Seus Direitos (LGPD)",
            content: "De acordo com a Lei Geral de Proteção de Dados (Lei 13.709/2018), você tem direito a: confirmar a existência de tratamento dos seus dados; acessar seus dados; corrigir dados incompletos, inexatos ou desatualizados; solicitar a anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei; revogar seu consentimento a qualquer momento; e obter informações sobre com quem compartilhamos seus dados. Para exercer qualquer desses direitos, entre em contato conosco pelo e-mail: contato@natuclinic.com.br."
        },
        {
            title: "Proteção de Dados de Menores",
            content: "Nosso site e serviços não são direcionados a menores de 18 anos e não coletamos intencionalmente dados pessoais de crianças ou adolescentes. Caso identifiquemos que dados de menores foram coletados sem o consentimento dos responsáveis legais, procederemos à exclusão imediata dessas informações."
        },
        {
            title: "Segurança das Informações",
            content: "Implementamos medidas técnicas e organizacionais adequadas para proteger seus dados contra acessos não autorizados, perda, alteração ou destruição acidental, incluindo criptografia, controle de acesso e monitoramento contínuo dos nossos sistemas."
        },
        {
            title: "Encarregado de Dados (DPO)",
            content: "O Encarregado pelo Tratamento de Dados Pessoais (DPO) do Instituto Natuclinic pode ser contatado pelo e-mail: contato@natuclinic.com.br ou pelo WhatsApp (61) 98258-2150. É o canal oficial para dúvidas, solicitações e exercício dos seus direitos previstos na LGPD."
        },
        {
            title: "Canal de Reclamação à ANPD",
            content: "Caso considere que o tratamento dos seus dados pessoais viola as disposições da LGPD, você tem o direito de peticionar à Autoridade Nacional de Proteção de Dados (ANPD), órgão regulador responsável pela fiscalização da lei no Brasil. Mais informações em: www.gov.br/anpd."
        },
        {
            title: "Alterações nesta Política",
            content: "Esta Política de Privacidade pode ser atualizada periodicamente para refletir mudanças em nossas práticas ou na legislação aplicável. Notificaremos alterações relevantes por meio do site. Recomendamos a leitura periódica deste documento."
        }
    ];

    return (
        <div ref={containerRef} className="min-h-screen bg-white">
            {/* Minimal Header */}
            <div className="pt-32 pb-16 md:pt-48 md:pb-24 border-b border-gray-50">
                <div className="desktop-container">
                    <button
                        onClick={goBack}
                        className="flex items-center gap-2 text-natu-brown/40 hover:text-natu-brown transition-colors mb-8 text-xs uppercase tracking-widest font-bold group"
                    >
                        <Unicon name="arrow-left" size={14} className="group-hover:-translate-x-1 transition-transform" />
                        Voltar
                    </button>
                    <h1 className="text-4xl md:text-6xl font-sans font-bold text-natu-brown leading-tight tracking-tight">
                        Política de <br />
                        <span className="font-bold">Privacidade</span>
                    </h1>
                    <p className="mt-8 text-natu-brown/40 font-sans text-xs uppercase tracking-[0.2em] font-bold">
                        Última atualização: Dezembro de 2026
                    </p>
                </div>
            </div>

            {/* Policy Content - Nubank Inspired Layout */}
            <div className="py-20 md:py-32 policy-content">
                <div className="desktop-container">
                    <div className="max-w-3xl mx-auto space-y-20">
                        {sections.map((section, index) => (
                            <section key={index} id={section.id} className="policy-section scroll-mt-32">
                                <h2 className="text-2xl font-sans font-bold tracking-tight text-natu-brown mb-6 flex items-center gap-4">
                                    {section.title}
                                </h2>
                                <p className="text-gray-500 font-sans font-light text-lg leading-relaxed text-pretty">
                                    {section.content}
                                </p>
                            </section>
                        ))}
                    </div>
                </div>
            </div>

            {/* Simple Footer CTA */}
            <div className="py-24 bg-[#F9F7F5] border-t border-gray-100">
                <div className="desktop-container text-center">
                    <h3 className="font-sans font-bold tracking-tight text-3xl text-natu-brown mb-8">Dúvidas sobre seus dados?</h3>
                    <a
                        href="https://wa.me/5561982582150?text=Olá! Tenho uma dúvida sobre a proteção de meus dados na Natuclinic."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-4 bg-natu-brown text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-black transition-all"
                    >
                        Falar com o Encarregado
                        <Unicon name="phone" size={14} />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
