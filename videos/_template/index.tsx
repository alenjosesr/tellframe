import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {Backdrop, Sound, TopBar, type Video, type VideoProps, color, format} from '../../shared';
import score from './assets/audio/score.wav';
import {Hook} from './scenes/Hook';

// Scene starts, in frames. 15 frames is one beat. When `total` changes, change `seconds` in score.mjs too.
const T = {hook: 0, total: 120};

const Main: React.FC<VideoProps> = ({voiceover}) => (
  <AbsoluteFill>
    <Backdrop moods={[{at: 0, a: color.accent, b: color.second}]} />
    <Sequence from={T.hook} durationInFrames={T.total} name="1 Hook"><Hook /></Sequence>
    <TopBar label="topic" />
    <Sound score={score} voiceover={voiceover} />
  </AbsoluteFill>
);

export const video: Video = {id: 'VIDEO_NAME', component: Main, defaultProps: {voiceover: false}, durationInFrames: T.total, ...format};
