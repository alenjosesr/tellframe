import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {Backdrop, type Cue, Sound, TopBar, type Video, type VideoProps, color, format, hits} from '../../shared';
import score from './assets/audio/score.wav';
import lines from './assets/audio/voice.json';
import voice from './assets/audio/voice.wav';
import {blue, orange, red} from './light';
import {Colours, RAYS} from './scenes/Colours';
import {End} from './scenes/End';
import {Hook} from './scenes/Hook';
import {BOUNCES, Scatter} from './scenes/Scatter';
import {Sunset} from './scenes/Sunset';

// Scene starts, in frames. 15 frames is one beat. When `total` changes, change `seconds` in score.mjs too.
const T = {hook: 0, colours: 90, scatter: 210, sunset: 360, end: 480, total: 600};

const cues: Cue[] = [
  [T.colours, 'impact', 0.4],
  ...hits(T.colours, RAYS, 'pop', 0.4),
  [T.scatter - 6, 'whoosh', 0.5],
  ...hits(T.scatter, BOUNCES, 'pop', 0.35),
  [T.sunset - 6, 'whoosh', 0.5],
  [T.end, 'impact', 0.45],
  [T.end + 24, 'success', 0.4],
];

const Main: React.FC<VideoProps> = ({voiceover}) => (
  <AbsoluteFill>
    <Backdrop
      moods={[
        {at: 0, a: blue, b: color.third},
        {at: T.colours, a: color.accent, b: color.third},
        {at: T.scatter, a: blue, b: color.second},
        {at: T.sunset, a: blue, b: color.third},
        {at: T.sunset + 70, a: orange, b: red},
        {at: T.end, a: blue, b: color.accent},
      ]}
    />
    <Sequence durationInFrames={T.colours} name="1 Hook"><Hook /></Sequence>
    <Sequence from={T.colours} durationInFrames={T.scatter - T.colours} name="2 Colours"><Colours /></Sequence>
    <Sequence from={T.scatter} durationInFrames={T.sunset - T.scatter} name="3 Scatter"><Scatter /></Sequence>
    <Sequence from={T.sunset} durationInFrames={T.end - T.sunset} name="4 Sunset"><Sunset /></Sequence>
    <Sequence from={T.end} durationInFrames={T.total - T.end} name="5 End"><End /></Sequence>
    <TopBar label="science" />
    <Sound score={score} cues={cues} voiceover={voiceover} voice={{src: voice, lines}} />
  </AbsoluteFill>
);

export const video: Video = {id: 'why-the-sky-is-blue', component: Main, defaultProps: {voiceover: true}, durationInFrames: T.total, ...format};
