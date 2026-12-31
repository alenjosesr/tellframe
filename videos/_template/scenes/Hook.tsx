import React from 'react';
import {Headline, Scene, Tag, color, safe} from '../../../shared';

export const Hook: React.FC = () => (
  <Scene enter={false}>
    <Tag from={-20} style={{position: 'absolute', left: safe.x, top: 330}}>topic</Tag>
    <Headline
      from={-40} step={2} size={132}
      lines={[{text: 'Your hook,'}, {text: 'in one line.', color: color.accent}]}
      style={{position: 'absolute', left: safe.x, top: 392}}
    />
  </Scene>
);
