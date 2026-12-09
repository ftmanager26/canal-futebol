import React from "react";
import { Composition } from "remotion";
import { VideoJogo, VideoJogoProps } from "./VideoJogo";
import { ApresentacaoJogo, ApresentacaoJogoProps, calculateMetadata, jogoPadrao } from "./ApresentacaoJogo";

export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_FPS = 30;

const defaultProps: VideoJogoProps = {
  timeCasa: "Time A",
  timeFora: "Time B",
  placarCasa: 2,
  placarFora: 1,
  rodada: "Rodada 1",
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VideoJogo"
        component={VideoJogo}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        fps={VIDEO_FPS}
        durationInFrames={VIDEO_FPS * 8}
        defaultProps={defaultProps}
      />
      <Composition
        id="ApresentacaoJogo"
        component={ApresentacaoJogo}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        fps={VIDEO_FPS}
        durationInFrames={VIDEO_FPS * 17}
        defaultProps={{ jogo: jogoPadrao } satisfies ApresentacaoJogoProps}
        calculateMetadata={calculateMetadata}
      />
    </>
  );
};
