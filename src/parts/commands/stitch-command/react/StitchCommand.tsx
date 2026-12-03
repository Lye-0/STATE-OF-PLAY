'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as StitchCommandProps };
/** 実候補を中央の節点から左右へ読むコマンドスレッド。選択の輪が緩やかに巡る。 */
export default function StitchCommand(props:CommandProps) {
 return <CommandView {...props} skin="stitch-command" />;
}
