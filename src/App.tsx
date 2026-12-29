import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { contato, produtoPrincipal, projetos } from './data/projetos';
import type { Projeto } from './data/projetos';
import { categoriasSistemasIA, servicosPrincipais } from './data/servicos';
import ModalProjeto from './components/ModalProjeto';

const totalProjetos = projetos.length;
const totalClientes = projetos.filter((p) => p.categoria === 'cliente').length;
const totalConceitos = projetos.filter((p) => p.categoria === 'conceito').length;
const totalSistemasIA = categoriasSistemasIA.reduce(
  (soma, categoria) => soma + categoria.sistemas.length,
  0,
);

/* ---------- motion: revelar ao entrar na tela ---------- */
function Reveal({
  children,
  atraso = 0,
  className = '',
}: {
  children: ReactNode;
  atraso?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas[0].isIntersecting) {
          setVisivel(true);
          observador.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visivel ? 'visivel' : ''} ${className}`}
      style={{ transitionDelay: `${atraso}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------- palavra rotativa do hero ---------- */
const palavrasHero = ['sites', 'sistemas', 'plataformas', 'automações'];

function PalavraRotativa() {
  const [indice, setIndice] = useState(0);
  useEffect(() => {
    const temporizador = setInterval(
      () => setIndice((atual) => (atual + 1) % palavrasHero.length),
      2400,
    );
    return () => clearInterval(temporizador);
  }, []);
  return (
    <span className="palavra-rotativa" aria-live="polite">
      <span key={palavrasHero[indice]} className="palavra-atual">
        {palavrasHero[indice]}
      </span>
    </span>
  );
}

/* ---------- conteúdo ---------- */
const agora = [
  {
    rotulo: 'Produto principal',
    titulo: 'EloTuri',
    texto:
      'Plataforma que conecta agências e hospedagens pelo mesmo elo: disponibilidade em tempo real, busca com filtros e contato direto pelo WhatsApp. É o produto que estou construindo e evoluindo todos os dias.',
    link: produtoPrincipal.url,
    linkTexto: 'Conhecer o EloTuri',
  },
  {
    rotulo: 'Frente comercial',
    titulo: 'Sites para negócios locais',
    texto:
      'Sites completos para pousadas, agências, restaurantes, lojas e serviços — com identidade real da marca, fotos, catálogo e reserva ou pedido direto pelo WhatsApp. Um projeto novo publicado atrás do outro.',
    link: '/projetos',
    linkTexto: 'Ver os projetos',
  },
  {
    rotulo: 'Expansão',
    titulo: 'Sistemas, automação e IA',
    texto: `Painéis de gestão, CMS, agente de WhatsApp e um catálogo de ${totalSistemasIA} sistemas de IA para atendimento, vendas e organização — a próxima camada de tudo que já construí.`,
    link: '#servicos',
    linkTexto: 'Ver serviços',
  },
];

const areas = [
  {
    titulo: 'Produtos e plataformas',
    texto:
      'Produto digital de ponta a ponta: regra de negócio, interface, dados em tempo real e evolução contínua depois do lançamento.',
    provas: ['EloTuri', 'Disponibilidade em tempo real', 'Busca e filtros'],
  },
  {
    titulo: 'Sites que convertem',
    texto:
      'Sites rápidos e com identidade própria, desenhados para transformar visita em conversa: reserva, pedido e orçamento pelo WhatsApp.',
    provas: [`${totalProjetos} projetos publicados`, 'Empresas reais e conceitos', 'Mobile primeiro'],
  },
  {
    titulo: 'Sistemas internos e CMS',
    texto:
      'Painéis para a equipe atualizar conteúdo, organizar operação e enxergar o negócio sem depender de programador para cada ajuste.',
    provas: ['Área administrativa', 'Gestão de conteúdo', 'Dashboards'],
  },
  {
    titulo: 'Automação e inteligência artificial',
    texto:
      'Agentes e fluxos que atendem, agendam, apresentam catálogo e organizam pedidos — com revisão humana onde importa.',
    provas: ['Agente de WhatsApp', `${totalSistemasIA} sistemas de IA`, 'Atendimento e vendas'],
  },
  {
    titulo: 'Turismo e hospitalidade',
    texto:
      'Pousadas, hostels, agências de passeios e restaurantes: a área onde meu trabalho de hoje está concentrado e onde o EloTuri nasceu.',
    provas: ['Hospedagens', 'Agências', 'Restaurantes'],
  },
  {
    titulo: 'Mobilidade e transfers',
    texto:
      'Rotas, frotas, cotação e chamada de carro: interfaces de transporte pensadas para quem está com a mala na mão e pressa de resolver.',
    provas: ['Transfers', 'Cotação online', 'Interface de aplicativo'],
  },
  {
    titulo: 'Comércio e catálogos',
    texto:
      'Vitrines e catálogos para lojas e ateliês, com filtro por tipo, galeria e encomenda direta — o produto artesanal com cara de loja grande.',
    provas: ['Catálogo artesanal', 'Galeria com zoom', 'Encomenda pelo WhatsApp'],
  },
  {
    titulo: 'Presença digital e marketing',
    texto:
      'Identidade, conteúdo e tráfego trabalhando juntos: o site como centro, as redes como vitrine e o anúncio trazendo quem procura.',
    provas: ['Social media', 'Tráfego pago', 'Identidade visual'],
  },
];

const stack: Array<{ grupo: string; itens: Array<[string, 1 | 2 | 3]> }> = [
  {
    grupo: 'Front-end',
    itens: [
      ['React', 3],
      ['TypeScript', 3],
      ['Vite', 2],
      ['JavaScript', 2],
      ['HTML5', 1],
      ['CSS moderno', 2],
      ['Motion e microinterações', 1],
    ],
  },
  {
    grupo: 'Back-end e dados',
    itens: [
      ['Node.js', 3],
      ['Firebase', 2],
      ['APIs', 2],
      ['Autenticação', 1],
      ['Dados em tempo real', 2],
    ],
  },
  {
    grupo: 'Produto e entrega',
    itens: [
      ['Git e GitHub', 2],
      ['Vercel', 2],
      ['Design de interface', 3],
      ['SEO técnico', 1],
      ['Acessibilidade', 1],
      ['Performance', 2],
    ],
  },
];

const resultadosServicos = [
  'Reserva direta no WhatsApp',
  'Produto que evolui com o negócio',
  'Link profissional para compartilhar',
  'Operação sem retrabalho',
  'Instagram ativo e confiável',
  'Você atualiza sem programador',
  'Atendimento mesmo fora do horário',
  'Cliente novo direto no WhatsApp',
];

const versoes = [
  {
    nome: 'v2 · Full Stack',
    fase: 'O começo',
    texto: 'Meu primeiro portfólio. Ainda sem projetos conhecidos para mostrar, mas com grandes sonhos — e a certeza de que era construindo, um dia de cada vez, que eu me tornaria o desenvolvedor dos projetos que viriam.',
    url: 'https://v2.italosergio.com.br',
  },
  {
    nome: 'v3 · Mobilidade',
    fase: 'Aprendizado e escala',
    texto: 'A fase do aprendizado em ritmo acelerado: projetos reais, em produção, impactando milhares de pessoas que usavam o meu trabalho todos os dias. Foi aqui que a técnica virou responsabilidade.',
    url: 'https://v3.italosergio.com.br',
  },
  {
    nome: 'v4 · Turismo',
    fase: 'Negócio próprio',
    texto: 'O começo da minha empresa. Decidi migrar de área em busca de novos desafios: levar tecnologia a um público que ainda não tinha acesso a ela — pousadas, agências e negócios locais que merecem as mesmas ferramentas das grandes empresas.',
    url: 'https://v4.italosergio.com.br',
  },
  {
    nome: 'v5 · Geral',
    fase: 'Hoje',
    texto: 'A versão atual, no domínio principal: a visão completa da trajetória — experiência em várias áreas, um produto próprio e o que estou construindo agora, com a mesma vontade do primeiro portfólio.',
    url: '#topo',
    atual: true,
  },
];

const processo = [
  {
    titulo: 'Entender',
    texto: 'Como o negócio vende hoje, quem é o cliente e onde a operação trava.',
  },
  {
    titulo: 'Prototipar',
    texto: 'Você vê funcionando antes de publicar, com sua marca e suas fotos.',
  },
  {
    titulo: 'Aprovar e publicar',
    texto: 'Ajustes até ficar do seu jeito. Nada vai ao ar sem o seu ok.',
  },
  {
    titulo: 'Evoluir',
    texto: 'Depois do lançamento, o projeto continua: novos recursos, conteúdo e melhoria contínua.',
  },
];

/* ---------- projetos ---------- */
type Filtro = 'todos' | 'cliente' | 'conceito';

function CardProjeto({ p, aoAbrir }: { p: Projeto; aoAbrir: (evento: React.MouseEvent) => void }) {
  return (
    <article className="card">
      <button
        type="button"
        className="card-overlay"
        onClick={aoAbrir}
        aria-haspopup="dialog"
        aria-label={`Conhecer o projeto ${p.nome}`}
      />
      <div className="card-imagem">
        <img src={p.imagem} alt={p.nome} loading="lazy" decoding="async" />
      </div>
      <div className="card-corpo">
        <div className="card-meta">
          <span className={`chip ${p.categoria}`}>{p.rotulo}</span>
          <span className="lancamento">{p.lancamento}</span>
        </div>
        <h3>{p.nome}</h3>
        <p>{p.descricao}</p>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t} className="chip suave">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}


/* ---------- cabeçalho com seção ativa ---------- */
function Cabecalho({
  secaoAtiva,
  paginaProjetos = false,
}: {
  secaoAtiva: string;
  paginaProjetos?: boolean;
}) {
  const [menuAberto, setMenuAberto] = useState(false);
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  const prefixo = paginaProjetos ? '/' : '';
  const linksMenu: Array<[string, string, string]> = [
    [`${prefixo}#agora`, 'Agora', 'agora'],
    [`${prefixo}#areas`, 'Áreas', 'areas'],
    ['/projetos', 'Projetos', 'projetos'],
    [`${prefixo}#stack`, 'Stack', 'stack'],
    [`${prefixo}#servicos`, 'Serviços', 'servicos'],
    [`${prefixo}#sobre`, 'Sobre', 'sobre'],
  ];

  return (
    <header className={`header ${rolou ? 'rolou' : ''}`}>
      <a className="brand" href={paginaProjetos ? '/' : '#topo'} aria-label="Ítalo Sérgio — início">
        <img className="brand-logo" src="/images/logo-is-dev-simbolo.webp" alt="" />
      </a>
      <nav className="nav" aria-label="Principal">
        {linksMenu.map(([href, rotulo, id]) => (
          <a
            key={id}
            href={href}
            className={secaoAtiva === id ? 'ativo' : ''}
            aria-current={secaoAtiva === id ? 'true' : undefined}
          >
            {rotulo}
          </a>
        ))}
        <a className="btn btn-primario btn-header" href={contato.whatsapp} target="_blank" rel="noreferrer">
          Vamos conversar
        </a>
      </nav>
      <button
        type="button"
        className="menu-botao"
        aria-expanded={menuAberto}
        aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
        onClick={() => setMenuAberto((aberto) => !aberto)}
      >
        <span />
        <span />
        <span />
      </button>
      {menuAberto && (
        <nav className="menu-mobile" aria-label="Menu">
          {linksMenu.map(([href, rotulo, id]) => (
            <a
              key={id}
              href={href}
              className={secaoAtiva === id ? 'ativo' : ''}
              aria-current={secaoAtiva === id ? 'true' : undefined}
              onClick={() => setMenuAberto(false)}
            >
              {rotulo}
            </a>
          ))}
          <a
            className="btn btn-primario"
            href={contato.whatsapp}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuAberto(false)}
          >
            Vamos conversar no WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}

function Rodape() {
  return (
    <>
      <footer className="footer">
        <div className="wrap footer-base">
          <span>
            <strong>Ítalo Sérgio</strong> · Desenvolvedor Full Stack · Portfólio v5
          </span>
          <span className="footer-links">
            <a href="https://v2.italosergio.com.br" target="_blank" rel="noreferrer">v2</a>
            <a href="https://v3.italosergio.com.br" target="_blank" rel="noreferrer">v3</a>
            <a href="https://v4.italosergio.com.br" target="_blank" rel="noreferrer">v4</a>
            <a href={contato.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={contato.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </span>
        </div>
      </footer>

      <a
        className="float-whats"
        href={contato.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label={`Falar com Ítalo no WhatsApp ${contato.whatsappNumero}`}
      >
        <svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true">
          <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4.6 27l5.6-1.4c1.7 1 3.7 1.5 5.8 1.5 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.7c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.9 1 1-3.8-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.8C5.4 9.4 10.2 4.7 16 4.7S26.6 9.4 26.6 15 21.8 24.7 16 24.7zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.2 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" />
        </svg>
      </a>
    </>
  );
}

function SecaoProjetos() {
  const [filtro, setFiltro] = useState<Filtro>('todos');
  const [quantidade, setQuantidade] = useState(9);
  const [selecionado, setSelecionado] = useState<Projeto | null>(null);
  const ultimoFocoRef = useRef<HTMLElement | null>(null);

  const filtrados = projetos.filter((p) => filtro === 'todos' || p.categoria === filtro);
  const visiveis = filtrados.slice(0, quantidade);

  const abrir = (p: Projeto) => (evento: React.MouseEvent) => {
    ultimoFocoRef.current = evento.currentTarget as HTMLElement;
    setSelecionado(p);
  };
  const fechar = () => {
    setSelecionado(null);
    requestAnimationFrame(() => ultimoFocoRef.current?.focus());
  };

  const filtros: Array<[Filtro, string, number]> = [
    ['todos', 'Todos', totalProjetos],
    ['cliente', 'Empresas reais', totalClientes],
    ['conceito', 'Conceitos', totalConceitos],
  ];

  return (
    <section className="secao" id="projetos">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Projetos</p>
          <h2>
            {totalProjetos} projetos publicados,
            <br />
            <span className="destaque">todos no ar, com código público.</span>
          </h2>
          <p className="lead">
            Empresas reais e conceitos fictícios, cada um com identidade própria. Clique num
            projeto para conhecer a ideia, a construção e o intuito antes de visitar o site.
          </p>
        </Reveal>

        <div className="filtros" role="group" aria-label="Filtrar projetos">
          {filtros.map(([id, rotulo, total]) => (
            <button
              key={id}
              type="button"
              className={filtro === id ? 'filtro ativo' : 'filtro'}
              aria-pressed={filtro === id}
              onClick={() => {
                setFiltro(id);
                setQuantidade(9);
              }}
            >
              {rotulo} <span>{total}</span>
            </button>
          ))}
        </div>

        <div className="cards">
          {visiveis.map((p, i) => (
            <Reveal key={p.nome} atraso={(i % 3) * 90}>
              <CardProjeto p={p} aoAbrir={abrir(p)} />
            </Reveal>
          ))}
        </div>

        <div className="ver-mais">
          <a className="btn btn-primario btn-grande" href="/projetos">
            Abrir página de projetos com busca →
          </a>
        </div>

        {filtrados.length > quantidade && (
          <div className="ver-mais">
            <button
              type="button"
              className="btn btn-contorno btn-grande"
              onClick={() => setQuantidade((atual) => atual + 9)}
            >
              Ver mais projetos ({filtrados.length - quantidade} restantes) ↓
            </button>
          </div>
        )}
      </div>

      {selecionado && <ModalProjeto projeto={selecionado} aoFechar={fechar} />}
    </section>
  );
}

/* ---------- página ---------- */
function PaginaInicial() {
  const [secaoAtiva, setSecaoAtiva] = useState('');

  useEffect(() => {
    const ids = ['agora', 'areas', 'projetos', 'stack', 'servicos', 'trajetoria', 'sobre', 'contato'];
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) setSecaoAtiva(entrada.target.id);
        }
      },
      { rootMargin: '-38% 0px -55% 0px' },
    );
    for (const id of ids) {
      const elemento = document.getElementById(id);
      if (elemento) observador.observe(elemento);
    }
    return () => observador.disconnect();
  }, []);

  return (
    <>
      <Cabecalho secaoAtiva={secaoAtiva} />

      <main id="topo">
        {/* hero */}
        <section className="hero">
          <div className="hero-grade" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-texto">
              <p className="hero-status">
                <span className="ponto-vivo" aria-hidden="true" />
                Brasil · trabalho remoto · disponível para projetos e oportunidades
              </p>
              <h1>
                Ítalo Sérgio
                <span className="hero-cargo">
                  Desenvolvedor <span className="destaque">Full Stack</span>
                </span>
              </h1>
              <p className="hero-frase">
                Construo <PalavraRotativa /> que vendem, organizam e fazem o negócio andar —
                da interface ao banco de dados, com React, TypeScript e Node.js.
              </p>
              <div className="hero-cta">
                <a className="btn btn-primario btn-grande" href="/projetos">
                  Ver projetos ({totalProjetos})
                </a>
                <a className="btn btn-contorno btn-grande" href={contato.github} target="_blank" rel="noreferrer">
                  GitHub @{contato.githubHandle}
                </a>
              </div>
              <dl className="hero-numeros">
                <div>
                  <dt>{totalProjetos}</dt>
                  <dd>projetos publicados</dd>
                </div>
                <div>
                  <dt>{totalClientes}</dt>
                  <dd>empresas reais</dd>
                </div>
                <div>
                  <dt>{areas.length}</dt>
                  <dd>áreas de atuação</dd>
                </div>
                <div>
                  <dt>1</dt>
                  <dd>produto próprio: EloTuri</dd>
                </div>
              </dl>
            </div>

            <figure className="hero-foto">
              <img
                src="/images/italo-sergio.webp"
                alt="Ítalo Sérgio, desenvolvedor full stack, em sua estação de trabalho"
              />
              <figcaption>
                <strong>Ítalo Sérgio</strong>
                <span>React · TypeScript · Node.js</span>
              </figcaption>
              <span className="hero-chip chip-react" aria-hidden="true">React</span>
              <span className="hero-chip chip-ts" aria-hidden="true">TypeScript</span>
              <span className="hero-chip chip-node" aria-hidden="true">Node.js</span>
            </figure>
          </div>

          <div className="marquee" aria-hidden="true">
            <div className="marquee-trilha">
              {[0, 1].map((copia) => (
                <span key={copia}>
                  Sites&nbsp;·&nbsp;Sistemas&nbsp;·&nbsp;Plataformas&nbsp;·&nbsp;Automação&nbsp;·&nbsp;
                  Inteligência Artificial&nbsp;·&nbsp;E-commerce&nbsp;·&nbsp;Dashboards&nbsp;·&nbsp;
                  WhatsApp&nbsp;·&nbsp;
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* agora */}
        <section className="secao" id="agora">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">Agora</p>
              <h2>
                O que estou <span className="destaque">construindo hoje</span>
              </h2>
              <p className="lead">
                Experiência em várias áreas, foco no presente: um produto próprio, uma frente
                comercial de sites e a expansão para sistemas e automação.
              </p>
            </Reveal>
            <div className="grade-3">
              {agora.map((item, i) => (
                <Reveal key={item.titulo} atraso={i * 110}>
                  <article className="mini-card agora-card">
                    <span className="agora-rotulo">
                      <span className="ponto-vivo" aria-hidden="true" />
                      {item.rotulo}
                    </span>
                    <h3>{item.titulo}</h3>
                    <p>{item.texto}</p>
                    <a
                      className="link-seta"
                      href={item.link}
                      {...(item.link.startsWith('http')
                        ? { target: '_blank', rel: 'noreferrer' }
                        : {})}
                    >
                      {item.linkTexto} →
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* áreas */}
        <section className="secao alt" id="areas">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">Áreas de experiência</p>
              <h2>
                Não é um nicho só.
                <br />
                <span className="destaque">É repertório.</span>
              </h2>
            </Reveal>
            <div className="areas-lista">
              {areas.map((area, i) => (
                <Reveal key={area.titulo} atraso={Math.min(i, 4) * 70}>
                  <article className="area-linha">
                    <span className="area-num">{String(i + 1).padStart(2, '0')}</span>
                    <div className="area-texto">
                      <h3>{area.titulo}</h3>
                      <p>{area.texto}</p>
                    </div>
                    <div className="tags area-provas">
                      {area.provas.map((prova) => (
                        <span key={prova} className="chip suave">
                          {prova}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <SecaoProjetos />

        {/* stack */}
        <section className="secao alt" id="stack">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">Stack</p>
              <h2>
                Ferramentas de <span className="destaque">quem entrega</span>
              </h2>
              <p className="lead">
                Só o que os projetos publicados mostram na prática — sem lista inflada.
              </p>
            </Reveal>
            <div className="stack-linhas">
              {stack.map((grupo, i) => (
                <Reveal key={grupo.grupo} atraso={i * 100}>
                  <div className="stack-linha">
                    <span className="stack-grupo">
                      {String(i + 1).padStart(2, '0')} — {grupo.grupo}
                    </span>
                    <p className="stack-itens">
                      {grupo.itens.map(([item, peso]) => (
                        <span key={item} className={`stack-item peso-${peso}`}>
                          {item}
                        </span>
                      ))}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* serviços */}
        <section className="secao" id="servicos">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">Serviços</p>
              <h2>
                O que posso <span className="destaque">construir para você</span>
              </h2>
            </Reveal>
            <div className="servicos-mosaico">
              {servicosPrincipais.map((servico, i) => (
                <Reveal key={servico.nome} atraso={(i % 4) * 70} className={`mosaico-celula celula-${i + 1}`}>
                  <article className={`servico-bloco tema-${i % 4}`}>
                    <span className="servico-numero">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{servico.nome}</h3>
                    <p>{servico.descricao}</p>
                    <span className="servico-resultado">→ {resultadosServicos[i]}</span>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="ia-secao">
                <p className="eyebrow ia-eyebrow">Sistemas de inteligência artificial</p>
                <h3>
                  {totalSistemasIA} sistemas de IA para o seu negócio
                  <span className="ia-destaque"> crescer com estrutura</span>
                </h3>
                <div className="ia-textos">
                  <p>
                    Negócio moderno não cresce só com mais esforço — cresce com estrutura.
                    Enquanto a equipe está ocupada, alguém está chamando no WhatsApp, um lead
                    está esfriando sem follow-up e uma cobrança está vencendo sem ninguém
                    lembrar. Sistemas de IA assumem exatamente essas tarefas de rotina:
                    repetitivas, urgentes e fáceis de esquecer.
                  </p>
                  <p>
                    É assim que um negócio pequeno escala sem inchar: atende mais clientes com
                    a mesma equipe, responde em segundos a qualquer hora, não perde venda por
                    demora nem por esquecimento — e passa a enxergar a própria operação em
                    dados, não em achismo. A tecnologia trabalha na rotina; você e sua equipe
                    trabalham no crescimento.
                  </p>
                </div>

                <div className="ia-beneficios">
                  <div>
                    <strong>Atendimento que não dorme</strong>
                    <span>Resposta na hora, de madrugada, no domingo e no feriado.</span>
                  </div>
                  <div>
                    <strong>Escala sem inchar a equipe</strong>
                    <span>Mais clientes atendidos sem contratar na mesma proporção.</span>
                  </div>
                  <div>
                    <strong>Rotina no automático</strong>
                    <span>Agendamento, cobrança, follow-up e organização sem retrabalho.</span>
                  </div>
                  <div>
                    <strong>Decisão com dados</strong>
                    <span>Dashboard e relatórios mostrando onde o negócio ganha e onde vaza.</span>
                  </div>
                </div>

                <div className="ia-categorias">
                  {categoriasSistemasIA.map((categoria) => (
                    <article key={categoria.id} className="ia-categoria">
                      <h4>
                        {categoria.titulo}
                        <span>{categoria.sistemas.length} sistemas</span>
                      </h4>
                      <p>{categoria.descricao}</p>
                      <ul>
                        {categoria.sistemas.map((sistema) => (
                          <li key={sistema.nome}>{sistema.nome}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>

                <div className="ia-cta">
                  <p>
                    Não sabe por onde começar? A gente olha para a sua operação e identifica
                    onde a IA devolve tempo e dinheiro primeiro — sem compromisso.
                  </p>
                  <a className="btn btn-primario btn-grande" href={contato.whatsapp} target="_blank" rel="noreferrer">
                    Conversar sobre meu negócio
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* trajetória / versões */}
        <section className="secao alt" id="trajetoria">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">Trajetória</p>
              <h2>
                Cada versão, <span className="destaque">uma fase</span>
              </h2>
              <p className="lead">
                Meu portfólio evolui junto comigo — e todas as versões continuam no ar para
                comparar.
              </p>
            </Reveal>
            <div className="grade-4">
              {versoes.map((versao, i) => (
                <Reveal key={versao.nome} atraso={i * 90}>
                  <a
                    className={`mini-card versao-card ${versao.atual ? 'atual' : ''}`}
                    href={versao.url}
                    {...(versao.url.startsWith('http')
                      ? { target: '_blank', rel: 'noreferrer' }
                      : {})}
                  >
                    <span className="versao-fase">{versao.fase}</span>
                    <h3>{versao.nome}</h3>
                    <p>{versao.texto}</p>
                    <span className="link-seta">{versao.atual ? 'Você está aqui' : 'Visitar →'}</span>
                  </a>
                </Reveal>
              ))}
            </div>

            <div className="processo">
              {processo.map((passo, i) => (
                <Reveal key={passo.titulo} atraso={i * 90}>
                  <article className="passo">
                    <span>{i + 1}</span>
                    <h3>{passo.titulo}</h3>
                    <p>{passo.texto}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* sobre */}
        <section className="secao" id="sobre">
          <div className="wrap sobre-grid">
            <Reveal>
              <figure className="sobre-foto">
                <img
                  src="/images/italo-trabalhando.webp"
                  alt="Ítalo Sérgio trabalhando em seus projetos"
                  loading="lazy"
                />
              </figure>
            </Reveal>
            <Reveal atraso={120}>
              <p className="eyebrow">Sobre</p>
              <h2>
                Programador de produto,
                <br />
                <span className="destaque">não só de página.</span>
              </h2>
              <p className="lead">
                Sou Ítalo Sérgio, desenvolvedor full stack. Trabalho com React, TypeScript e
                Node.js construindo sites, sistemas e produtos digitais — do primeiro desenho à
                evolução depois do lançamento.
              </p>
              <p className="sobre-texto">
                Minha experiência atravessa turismo e hospitalidade, mobilidade, comércio,
                restaurantes e serviços. Hoje concentro essa bagagem em três frentes: o{' '}
                <strong>EloTuri</strong>, minha plataforma para agências e hospedagens; sites
                completos para negócios locais; e sistemas com automação e IA. Publico projetos
                continuamente — código aberto, no ar e evoluindo todos os dias.
              </p>
              <div className="sobre-links">
                <a className="btn btn-contorno" href={contato.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a className="btn btn-contorno" href={contato.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a className="btn btn-contorno" href={contato.instagram} target="_blank" rel="noreferrer">
                  Instagram {contato.instagramHandle}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* contato */}
        <section className="contato" id="contato">
          <div className="wrap contato-inner">
            <Reveal>
              <p className="eyebrow">Contato</p>
              <h2>
                Qual parte do seu negócio
                <br />
                <span className="destaque">precisa de tecnologia hoje?</span>
              </h2>
              <p className="lead">
                Pense em como a sua empresa pode evoluir — e trabalhar mais leve — depois de
                implementar a tecnologia certa: atendimento que não para, processos
                organizados e tempo de volta para você cuidar do que realmente importa. Me
                conta onde o seu negócio trava hoje e a gente conversa sobre qual área merece
                essa implementação primeiro, sem compromisso.
              </p>
              <div className="contato-dores">
                {[
                  'Perco cliente por demora no WhatsApp',
                  'Tudo no negócio depende de mim',
                  'Quero vender mais sem aumentar a equipe',
                ].map((dor) => (
                  <a
                    key={dor}
                    className="chip contato-dor"
                    href={`${contato.whatsapp}?text=${encodeURIComponent(`Olá, Ítalo! ${dor}. Pode me ajudar?`)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    “{dor}”
                  </a>
                ))}
              </div>
              <div className="contato-botoes">
                <a className="btn btn-primario btn-grande" href={contato.whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp {contato.whatsappNumero}
                </a>
                <a className="btn btn-contorno btn-grande" href={contato.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn {contato.linkedinHandle}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-base">
          <span>
            <strong>Ítalo Sérgio</strong> · Desenvolvedor Full Stack · Portfólio v5
          </span>
          <span className="footer-links">
            <a href="https://v2.italosergio.com.br" target="_blank" rel="noreferrer">v2</a>
            <a href="https://v3.italosergio.com.br" target="_blank" rel="noreferrer">v3</a>
            <a href="https://v4.italosergio.com.br" target="_blank" rel="noreferrer">v4</a>
            <a href={contato.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={contato.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </span>
        </div>
      </footer>

      <a
        className="float-whats"
        href={contato.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label={`Falar com Ítalo no WhatsApp ${contato.whatsappNumero}`}
      >
        <svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true">
          <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4.6 27l5.6-1.4c1.7 1 3.7 1.5 5.8 1.5 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.7c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.9 1 1-3.8-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.8C5.4 9.4 10.2 4.7 16 4.7S26.6 9.4 26.6 15 21.8 24.7 16 24.7zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.2 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" />
        </svg>
      </a>
    </>
  );
}

/* ---------- página /projetos com busca ---------- */
const nomesMeses = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function PaginaProjetos() {
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState<Filtro>('todos');
  const [data, setData] = useState('todas');
  const [selecionado, setSelecionado] = useState<Projeto | null>(null);
  const [quantidade, setQuantidade] = useState(6);
  const ultimoFocoRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.title = 'Projetos — Ítalo Sérgio';
  }, []);

  useEffect(() => {
    setQuantidade(6);
  }, [busca, filtro, data]);

  const datas = Array.from(
    new Set(projetos.map((p) => p.lancamento.slice(3))),
  ).sort((a, b) => {
    const [mesA, anoA] = a.split('/').map(Number);
    const [mesB, anoB] = b.split('/').map(Number);
    return anoA - anoB || mesA - mesB;
  });

  const termo = normalizar(busca.trim());
  const resultados = projetos.filter((p) => {
    if (filtro !== 'todos' && p.categoria !== filtro) return false;
    if (data !== 'todas' && !p.lancamento.endsWith(data)) return false;
    if (!termo) return true;
    const textoBuscavel = normalizar(
      [p.nome, p.rotulo, p.descricao, p.lancamento, ...p.tags].join(' '),
    );
    return termo.split(/\s+/).every((palavra) => textoBuscavel.includes(palavra));
  });

  const abrir = (p: Projeto) => (evento: React.MouseEvent) => {
    ultimoFocoRef.current = evento.currentTarget as HTMLElement;
    setSelecionado(p);
  };
  const fechar = () => {
    setSelecionado(null);
    requestAnimationFrame(() => ultimoFocoRef.current?.focus());
  };
  const limpar = () => {
    setBusca('');
    setFiltro('todos');
    setData('todas');
  };

  const filtros: Array<[Filtro, string, number]> = [
    ['todos', 'Todos', totalProjetos],
    ['cliente', 'Empresas reais', totalClientes],
    ['conceito', 'Conceitos', totalConceitos],
  ];

  return (
    <>
      <Cabecalho secaoAtiva="projetos" paginaProjetos />
      <main className="pagina-projetos">
        <div className="wrap">
          <a className="link-seta voltar" href="/">
            ← Voltar para a página inicial
          </a>
          <p className="eyebrow">Projetos</p>
          <h1>
            {totalProjetos} projetos publicados,
            <br />
            <span className="destaque">todos no ar, com código público.</span>
          </h1>
          <p className="lead">
            Busque por nome, tipo de negócio ou data de lançamento. Clique num projeto para
            conhecer a ideia, a construção e o intuito antes de visitar o site.
          </p>

          <div className="busca-projetos">
            <label className="busca-campo">
              <span>Buscar</span>
              <input
                type="search"
                value={busca}
                onChange={(evento) => setBusca(evento.target.value)}
                placeholder="Nome, tipo ou data — ex.: pousada, transfers, 28/12/2026"
                aria-label="Buscar projeto por nome, tipo ou data"
              />
            </label>
            <label className="busca-campo busca-data">
              <span>Data de lançamento</span>
              <select
                value={data}
                onChange={(evento) => setData(evento.target.value)}
                aria-label="Filtrar por data de lançamento"
              >
                <option value="todas">Todas as datas</option>
                {datas.map((mesAno) => {
                  const [mes, ano] = mesAno.split('/').map(Number);
                  return (
                    <option key={mesAno} value={mesAno}>
                      {nomesMeses[mes - 1]} de {ano}
                    </option>
                  );
                })}
              </select>
            </label>
          </div>

          <div className="filtros" role="group" aria-label="Filtrar por tipo de projeto">
            {filtros.map(([id, rotulo, total]) => (
              <button
                key={id}
                type="button"
                className={filtro === id ? 'filtro ativo' : 'filtro'}
                aria-pressed={filtro === id}
                onClick={() => setFiltro(id)}
              >
                {rotulo} <span>{total}</span>
              </button>
            ))}
            {(busca || filtro !== 'todos' || data !== 'todas') && (
              <button type="button" className="filtro limpar" onClick={limpar}>
                Limpar busca ×
              </button>
            )}
          </div>

          <p className="resultado-busca" aria-live="polite">
            {resultados.length === totalProjetos
              ? `Mostrando todos os ${totalProjetos} projetos.`
              : `${resultados.length} ${resultados.length === 1 ? 'projeto encontrado' : 'projetos encontrados'} de ${totalProjetos}.`}
          </p>

          {resultados.length > 0 ? (
            <div className="cards">
              {resultados.slice(0, quantidade).map((p, i) => (
                <Reveal key={p.nome} atraso={(i % 3) * 70}>
                  <CardProjeto p={p} aoAbrir={abrir(p)} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="sem-resultados">
              <h2>Nenhum projeto com essa busca</h2>
              <p>Tente outro nome, um tipo de negócio ou limpe os filtros para ver todos.</p>
              <button type="button" className="btn btn-primario btn-grande" onClick={limpar}>
                Ver todos os projetos
              </button>
            </div>
          )}

          {resultados.length > quantidade && (
            <div className="ver-mais">
              <button
                type="button"
                className="btn btn-contorno btn-grande"
                onClick={() => setQuantidade((atual) => atual + 6)}
              >
                Mostrar mais projetos ({resultados.length - quantidade} restantes) ↓
              </button>
            </div>
          )}
        </div>
      </main>
      <Rodape />
      {selecionado && <ModalProjeto projeto={selecionado} aoFechar={fechar} />}
    </>
  );
}

export default function App() {
  const rota = window.location.pathname.replace(/\/+$/, '') || '/';
  return rota === '/projetos' ? <PaginaProjetos /> : <PaginaInicial />;
}
