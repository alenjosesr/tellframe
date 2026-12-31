// The music. seconds: the video's length. drop: when the beat starts. mood: bright, calm or tense.
import {writeScore} from '../../scripts/score.mjs';

writeScore(import.meta.url, {seconds: 20, drop: 3, mood: 'bright'});
