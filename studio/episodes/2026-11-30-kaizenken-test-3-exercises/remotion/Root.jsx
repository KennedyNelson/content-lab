import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
export const FPS = 30, DUR = 39.4;
export const Root = () => <Composition id="Main" component={Main} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DUR * FPS)} />;
