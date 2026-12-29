import { useEffect, useRef } from 'react';
import type { Projeto } from '../data/projetos';
import { detalhesProjetos } from '../data/detalhes-projetos';
import type { DetalhesProjeto } from '../data/detalhes-projetos';

function detalhesDoProjeto(p: Projeto): DetalhesProjeto {
  return (
    detalhesProjetos[p.nome] ?? {
      resumo: p.descricao,
      construcao:
        'Página de apresentação completa, com abertura de impacto, seções organizadas na ordem em que o visitante decide e chamada de contato pelo WhatsApp sempre a um toque de distância — pensada primeiro para o celular.',
      tipografia:
        'Títulos com presença e texto de apoio limpo e legível sobre as fotos, numa identidade visual própria para este projeto, sem cara de modelo pronto.',
      intuito:
        p.categoria === 'cliente'
          ? 'Dar a esta empresa real um endereço próprio para compartilhar, onde a oferta se apresenta com a cara da marca e o contato acontece direto pelo WhatsApp.'
          : 'Modelo fictício que demonstra, na prática, uma linguagem visual nova — repertório vivo do que pode ser construído para uma empresa real.',
    }
  );
}

interface ModalProjetoProps {
  projeto: Projeto;
  aoFechar: () => void;
}

export default function ModalProjeto({ projeto: p, aoFechar }: ModalProjetoProps) {
  const detalhes = detalhesDoProjeto(p);
  const painelRef = useRef<HTMLDivElement>(null);
  const fecharRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    fecharRef.current?.focus();

    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') {
        evento.preventDefault();
        aoFechar();
        return;
      }
      if (evento.key !== 'Tab' || !painelRef.current) return;
      const focaveis = painelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (focaveis.length === 0) return;
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (evento.shiftKey && document.activeElement === primeiro) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primeiro.focus();
      }
    };

    document.addEventListener('keydown', aoTeclar);
    return () => {
      document.body.style.overflow = overflowAnterior;
      document.removeEventListener('keydown', aoTeclar);
    };
  }, [aoFechar]);

  return (
    <div
      className="modal-fundo"
      onMouseDown={(evento) => {
        if (evento.target === evento.currentTarget) aoFechar();
      }}
    >
      <div
        className="modal-projeto"
        role="dialog"
        aria-modal="true"
        aria-label={`Detalhes do projeto ${p.nome}`}
        ref={painelRef}
      >
        <div className="modal-capa">
          <img src={p.imagem} alt={`Capa do projeto ${p.nome}`} />
          <button
            type="button"
            className="modal-fechar"
            onClick={aoFechar}
            aria-label={`Fechar detalhes de ${p.nome}`}
            ref={fecharRef}
          >
            ×
          </button>
        </div>

        <div className="modal-corpo">
          <div className="modal-meta">
            <span className={`chip ${p.categoria}`}>{p.rotulo}</span>
            {p.tags.map((t) => (
              <span key={t} className="chip suave">
                {t}
              </span>
            ))}
            <span className="lancamento">Lançado em {p.lancamento}</span>
          </div>
          <h3>{p.nome}</h3>
          <p className="modal-resumo">{detalhes.resumo}</p>

          <div className="modal-secoes">
            <section className="modal-secao">
              <h4>Construção</h4>
              <p>{detalhes.construcao}</p>
            </section>
            <section className="modal-secao">
              <h4>Tipografia</h4>
              <p>{detalhes.tipografia}</p>
            </section>
            <section className="modal-secao">
              <h4>Intuito</h4>
              <p>{detalhes.intuito}</p>
            </section>
          </div>
        </div>

        <div className="modal-acoes">
          <a className="btn btn-primario btn-grande" href={p.url} target="_blank" rel="noreferrer">
            Visitar site no ar →
          </a>
          {p.github ? (
            <a className="btn btn-contorno btn-grande" href={p.github} target="_blank" rel="noreferrer">
              Visitar código do projeto
            </a>
          ) : (
            <span className="modal-sem-codigo">Código privado neste estudo</span>
          )}
        </div>
      </div>
    </div>
  );
}
