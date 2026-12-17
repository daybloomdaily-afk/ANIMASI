import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
export const Tes: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background:'#0f766e',color:'#fff',justifyContent:'center',alignItems:'center',fontSize:90,fontWeight:800,fontFamily:'sans-serif'}}>
    <div style={{opacity:interpolate(f,[0,20],[0,1]),transform:`scale(${interpolate(f,[0,20],[0.8,1],{extrapolateRight:'clamp'})})`}}>Remotion siap</div>
  </AbsoluteFill>;
};
