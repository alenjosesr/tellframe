import {Audio} from '@remotion/media';
import React from 'react';
import {Sequence} from 'remotion';
import click from '../assets/audio/click.wav';
import glitch from '../assets/audio/glitch.wav';
import impact from '../assets/audio/impact.wav';
import pop from '../assets/audio/pop.wav';
import success from '../assets/audio/success.wav';
import tick from '../assets/audio/tick.wav';
import whoosh from '../assets/audio/whoosh.wav';
import {duckUnder} from '../voice';

const effects = {click, glitch, impact, pop, success, tick, whoosh};
/** [frame, effect, loudness 0 to 1] */
export type Cue = [number, keyof typeof effects, number];

/** The same effect at several frames, counted from the start of a scene. */
export const hits = (start: number, frames: number[], name: Cue[1], volume: number) => frames.map((f): Cue => [start + f, name, volume]);

/** Music, effects and voice. Music and effects get quieter when there is a voice. */
export const Sound: React.FC<{
  score: string; cues?: Cue[]; voiceover: boolean; voice?: {src: string; lines: {at: number; frames: number}[]};
}> = ({score, cues = [], voiceover, voice}) => {
  const speaking = voiceover && voice ? voice : null;
  const duck = speaking ? duckUnder(speaking.lines) : () => 1;
  return (
    <>
      <Audio src={score} volume={(f) => 0.5 * duck(f)} />
      {speaking ? <Audio src={speaking.src} volume={0.85} /> : null}
      {cues.map(([from, name, volume], i) => (
        <Sequence key={i} from={from} durationInFrames={50} name={`${name} ${i}`} layout="none">
          <Audio src={effects[name]} volume={volume * (speaking ? 0.4 : 0.85)} />
        </Sequence>
      ))}
    </>
  );
};
