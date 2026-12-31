import React from 'react';
import {Composition} from 'remotion';
import '../shared/fonts';
import type {VideoProps} from '../shared';
import {videos} from '../videos';
import {Audited} from './Audited';

const all = videos.map(({component: Main, ...v}) => ({
  ...v, component: (props: VideoProps) => <Audited><Main {...props} /></Audited>,
}));

export const Root: React.FC = () => <>{all.map((v) => <Composition key={v.id} {...v} />)}</>;
