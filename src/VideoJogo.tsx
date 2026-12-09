import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type VideoJogoProps = {
  timeCasa: string;
  timeFora: string;
  placarCasa: number;
  placarFora: number;
  rodada: string;
};

const Titulo: React.FC<{ rodada: string }> = ({ rodada }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const y = interpolate(frame, [0, 20], [40, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center" }}>
      <div
        style={{
          marginTop: 160,
          fontSize: 72,
          fontWeight: 700,
          color: "#ffffff",
          opacity,
          transform: `translateY(${y}px)`,
        }}
      >
        {rodada}
      </div>
    </AbsoluteFill>
  );
};

const Time: React.FC<{ nome: string; delay: number }> = ({ nome, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const escala = spring({ frame: frame - delay, fps, config: { damping: 12 } });

  return (
    <div
      style={{
        fontSize: 84,
        fontWeight: 800,
        color: "#ffffff",
        textAlign: "center",
        transform: `scale(${escala})`,
      }}
    >
      {nome}
    </div>
  );
};

const Placar: React.FC<{ casa: number; fora: number }> = ({ casa, fora }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const escala = spring({ frame, fps, config: { damping: 10 } });

  return (
    <div
      style={{
        fontSize: 220,
        fontWeight: 900,
        color: "#ffd400",
        transform: `scale(${escala})`,
      }}
    >
      {casa} x {fora}
    </div>
  );
};

export const VideoJogo: React.FC<VideoJogoProps> = ({
  timeCasa,
  timeFora,
  placarCasa,
  placarFora,
  rodada,
}) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0b6623",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <Sequence from={0} durationInFrames={fps * 8}>
        <Titulo rodada={rodada} />
      </Sequence>

      <Sequence from={fps}>
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            gap: 60,
          }}
        >
          <Time nome={timeCasa} delay={0} />
          <Placar casa={placarCasa} fora={placarFora} />
          <Time nome={timeFora} delay={10} />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
