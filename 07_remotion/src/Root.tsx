import React from 'react';
import {Composition} from 'remotion';
import {Video003, VIDEO003_FRAMES} from './video003/Video003';

export const RemotionRoot: React.FC = () => (
  <Composition id="Video003" component={Video003} width={1080} height={1920} fps={30} durationInFrames={VIDEO003_FRAMES} />
);
