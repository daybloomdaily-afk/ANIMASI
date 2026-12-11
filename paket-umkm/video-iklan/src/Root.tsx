import React from 'react';
import {Composition} from 'remotion';
import {Tes} from './Tes';
import {Tutorial, DataTutorial, jadwal, FPS} from './Tutorial';
import contoh from '../public/tutorial/buku-kas/data.json';

export const Root: React.FC = () => (<>
  <Composition id="Tes" component={Tes} durationInFrames={60} fps={30} width={1080} height={1920} />
  <Composition id="Tutorial" component={Tutorial as any} fps={FPS} width={1080} height={1920} durationInFrames={300}
    defaultProps={contoh as unknown as DataTutorial}
    calculateMetadata={({props}) => ({durationInFrames: jadwal(props as unknown as DataTutorial).total})} />
</>);
