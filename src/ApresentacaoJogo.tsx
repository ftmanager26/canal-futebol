import React from "react";
import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type DadosJogo = {
  titulo: string;
  descricao: string;
  versao: string;
  tituloVersao: string;
  novidades: { tipo: string; titulo: string }[];
  tema: {
    fundo: string;
    texto: string;
    cartao: string;
    destaque: string;
    textoDestaque: string;
    apoio: string;
  };
  imagens: { capa?: string; icone?: string };
};

export type ApresentacaoJogoProps = { jogo: DadosJogo };

// Valores usados quando ./jogo ainda não foi lido (ex.: Studio local).
export const jogoPadrao: DadosJogo = {
  titulo: "Formula Team Manager",
  descricao: "Jogo web de gestão de equipe de automobilismo.",
  versao: "",
  tituloVersao: "",
  novidades: [],
  tema: {
    fundo: "#0c0d0f",
    texto: "#f1f2f4",
    cartao: "#141518",
    destaque: "#e10600",
    textoDestaque: "#ef7e7a",
    apoio: "#a6abb3",
  },
  imagens: {},
};

// Lê public/jogo/dados.json, gerado por `npm run jogo:ler` a partir de ./jogo.
export const calculateMetadata: CalculateMetadataFunction<ApresentacaoJogoProps> = async ({ props, abortSignal }) => {
  try {
    const resposta = await fetch(staticFile("jogo/dados.json"), { signal: abortSignal });
    if (!resposta.ok) return { props };
    const jogo = (await resposta.json()) as DadosJogo;
    return { props: { jogo: { ...jogoPadrao, ...jogo } } };
  } catch {
    return { props };
  }
};

const fonte = "Arial, Helvetica, sans-serif";

const Abertura: React.FC<{ jogo: DadosJogo }> = ({ jogo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const escala = spring({ frame, fps, config: { damping: 12 } });
  const opacidade = interpolate(frame, [10, 35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80, gap: 50 }}>
      {jogo.imagens.icone ? (
        <Img
          src={staticFile(jogo.imagens.icone)}
          style={{ width: 360, height: 360, borderRadius: 64, transform: `scale(${escala})` }}
        />
      ) : null}
      <div
        style={{
          fontSize: 120,
          fontWeight: 900,
          lineHeight: 1.05,
          textAlign: "center",
          color: jogo.tema.texto,
          opacity: opacidade,
          transform: `translateY(${interpolate(opacidade, [0, 1], [40, 0])}px)`,
        }}
      >
        {jogo.titulo}
      </div>
    </AbsoluteFill>
  );
};

const Capa: React.FC<{ jogo: DadosJogo }> = ({ jogo }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.2], { extrapolateRight: "clamp" });
  const opacidade = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const textoOpacidade = interpolate(frame, [25, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: opacidade }}>
      {jogo.imagens.capa ? (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img
            src={staticFile(jogo.imagens.capa)}
            style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})` }}
          />
        </AbsoluteFill>
      ) : null}
      <AbsoluteFill style={{ background: `linear-gradient(to top, ${jogo.tema.fundo} 15%, transparent 70%)` }} />
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: "0 80px 200px" }}>
        <div
          style={{
            fontSize: 56,
            lineHeight: 1.3,
            fontWeight: 700,
            color: jogo.tema.texto,
            opacity: textoOpacidade,
          }}
        >
          {jogo.descricao}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Novidades: React.FC<{ jogo: DadosJogo }> = ({ jogo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: 80, gap: 36 }}>
      <div style={{ fontSize: 44, fontWeight: 700, color: jogo.tema.textoDestaque, letterSpacing: 4 }}>
        {jogo.versao ? `NOVIDADES · VERSÃO ${jogo.versao}` : "NOVIDADES"}
      </div>
      {jogo.tituloVersao ? (
        <div style={{ fontSize: 68, fontWeight: 900, color: jogo.tema.texto, lineHeight: 1.15 }}>{jogo.tituloVersao}</div>
      ) : null}
      {jogo.novidades.map((item, i) => {
        const entrada = spring({ frame: frame - 20 - i * 12, fps, config: { damping: 14 } });
        return (
          <div
            key={`${item.tipo}-${item.titulo}`}
            style={{
              background: jogo.tema.cartao,
              borderLeft: `10px solid ${jogo.tema.destaque}`,
              borderRadius: 16,
              padding: "28px 36px",
              opacity: entrada,
              transform: `translateX(${interpolate(entrada, [0, 1], [120, 0])}px)`,
            }}
          >
            <div style={{ fontSize: 30, color: jogo.tema.apoio, marginBottom: 8 }}>{item.tipo}</div>
            <div style={{ fontSize: 44, fontWeight: 700, color: jogo.tema.texto, lineHeight: 1.2 }}>{item.titulo}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Encerramento: React.FC<{ jogo: DadosJogo }> = ({ jogo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const escala = spring({ frame, fps, config: { damping: 10 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 40 }}>
      <div
        style={{
          fontSize: 96,
          fontWeight: 900,
          color: jogo.tema.textoDestaque,
          textAlign: "center",
          padding: "0 80px",
          transform: `scale(${escala})`,
        }}
      >
        {jogo.titulo}
      </div>
      <div style={{ fontSize: 48, color: jogo.tema.apoio }}>Jogue no navegador</div>
    </AbsoluteFill>
  );
};

export const ApresentacaoJogo: React.FC<ApresentacaoJogoProps> = ({ jogo }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: jogo.tema.fundo, fontFamily: fonte }}>
      <Sequence from={0} durationInFrames={fps * 3}>
        <Abertura jogo={jogo} />
      </Sequence>
      <Sequence from={fps * 3} durationInFrames={fps * 5}>
        <Capa jogo={jogo} />
      </Sequence>
      <Sequence from={fps * 8} durationInFrames={fps * 6}>
        <Novidades jogo={jogo} />
      </Sequence>
      <Sequence from={fps * 14} durationInFrames={fps * 3}>
        <Encerramento jogo={jogo} />
      </Sequence>
    </AbsoluteFill>
  );
};
