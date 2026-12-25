import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {EpisodeFromJson, validateEpisode} from '../shared-assets-siluet-src/index';
import type {EpisodeJson} from '../shared-assets-siluet-src/index';
import ep from '../episode.json';
const errors = validateEpisode(ep);
if (errors.length) throw new Error(`JSON tidak valid: ${errors.join('; ')}`);
const totalSec = (ep as EpisodeJson).scenes.reduce((a, s) => a + s.durationSec, 0);
const Ruang13: React.FC = () => <EpisodeFromJson episode={ep as EpisodeJson} />;
const Root: React.FC = () => (
  <Composition id="Ruang13" component={Ruang13}
    durationInFrames={Math.round(totalSec * 30)} fps={30} width={1080} height={1920} />
);
registerRoot(Root);
