import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {Backdrop, type Cue, Sound, TopBar, type Video, type VideoProps, color, format, hits} from '../../shared';
import score from './assets/audio/score.wav';
import lines from './assets/audio/voice.json';
import voice from './assets/audio/voice.wav';
import {End, BUMP as DOWN} from './scenes/End';
import {HeldUp, LIFT} from './scenes/HeldUp';
import {Hook, LAND} from './scenes/Hook';
import {BUMP, Number, TICKS} from './scenes/Number';
import {OPEN, Question} from './scenes/Question';
import {DRIP, Zoom} from './scenes/Zoom';

// Scene starts, in frames. 15 frames is one beat. When `total` changes, change `seconds` in score.mjs too.
const T = {hook: 0, number: 90, question: 195, zoom: 285, held: 390, end: 495, total: 600};

const cues: Cue[] = [
  [LAND, 'impact', 0.45],
  ...hits(T.number, TICKS, 'tick', 0.5),
  [T.number + BUMP, 'impact', 0.55],
  [T.question + OPEN, 'click', 0.7],
  [T.zoom - 6, 'whoosh', 0.6],
  [T.zoom + DRIP, 'pop', 0.7],
  [T.held + LIFT - 6, 'whoosh', 0.45],
  [T.end, 'pop', 0.4],
  [T.end + DOWN, 'impact', 0.55],
];

const Main: React.FC<VideoProps> = ({voiceover}) => (
  <AbsoluteFill>
    <Backdrop
      moods={[
        {at: 0, a: color.second, b: color.third},
        {at: T.number, a: color.accent, b: color.second},
        {at: T.question, a: color.third, b: color.warn},
        {at: T.zoom, a: color.second, b: color.third},
        {at: T.held, a: color.accent, b: color.second},
        {at: T.end, a: color.second, b: color.accent},
      ]}
    />
    <Sequence durationInFrames={T.number} name="1 Hook"><Hook /></Sequence>
    <Sequence from={T.number} durationInFrames={T.question - T.number} name="2 Number"><Number /></Sequence>
    <Sequence from={T.question} durationInFrames={T.zoom - T.question} name="3 Question"><Question /></Sequence>
    <Sequence from={T.zoom} durationInFrames={T.held - T.zoom} name="4 Zoom"><Zoom /></Sequence>
    <Sequence from={T.held} durationInFrames={T.end - T.held} name="5 Held up"><HeldUp /></Sequence>
    <Sequence from={T.end} durationInFrames={T.total - T.end} name="6 End"><End /></Sequence>
    <TopBar label="science" />
    <Sound score={score} cues={cues} voiceover={voiceover} voice={{src: voice, lines}} />
  </AbsoluteFill>
);

export const video: Video = {id: 'three-houses-in-the-sky', component: Main, defaultProps: {voiceover: true}, durationInFrames: T.total, ...format};
