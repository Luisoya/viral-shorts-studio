import React from 'react';
import {Composition} from 'remotion';
import {Video003, VIDEO003_FRAMES} from './video003/Video003';

// Una composición por variante de hook (video_003_spec.md §1). "Video003" = H3-A.
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Video003" component={Video003} defaultProps={{variant: 'A' as const}} width={1080} height={1920} fps={30} durationInFrames={VIDEO003_FRAMES} />
    <Composition id="Video003B" component={Video003} defaultProps={{variant: 'B' as const}} width={1080} height={1920} fps={30} durationInFrames={VIDEO003_FRAMES} />
    <Composition id="Video003C" component={Video003} defaultProps={{variant: 'C' as const}} width={1080} height={1920} fps={30} durationInFrames={VIDEO003_FRAMES} />
  </>
);
