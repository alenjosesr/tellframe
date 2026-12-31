import type {FC} from 'react';

export type VideoProps = {voiceover: boolean};

/** What every video's index.tsx exports as `video`. */
export type Video = {
  id: string; component: FC<VideoProps>; defaultProps: VideoProps;
  durationInFrames: number; width: number; height: number; fps: number;
};
