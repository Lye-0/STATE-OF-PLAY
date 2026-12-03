'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as OpenFrameCommandProps };
/** 実際の操作名とその説明を二つの噛み合う面へ置き、橙の筐体と濃紺の操作片で選ぶコマンドパレット。 */
export default function OpenFrameCommand(props:CommandProps) {
 return <CommandView {...props} skin="open-frame-command" />;
}
