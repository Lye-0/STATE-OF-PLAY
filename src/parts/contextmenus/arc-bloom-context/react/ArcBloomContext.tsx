'use client';
import React from 'react';
import {WorkbenchHost} from '../../../../shared/workbench/react-host';
import {arcDefaults,createArc} from '../../../../shared/workbench/arc-bloom';
import {contextMarkup} from '../../../../shared/workbench/context';
import type {ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type {ContextProps as ArcBloomContextProps};
export default function ArcBloomContext({className,style,id,apiRef,...options}:ContextProps){
 return <WorkbenchHost kind="contextmenus" skin="arc-bloom-context" options={{...arcDefaults,...options}}
  create={createArc} render={contextMarkup} className={className} style={style} id={id} apiRef={apiRef}/>;
}
