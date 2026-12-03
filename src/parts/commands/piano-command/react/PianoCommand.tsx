'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as PianoCommandProps };
/** 実候補を明暗の鍵として読むコマンド。柔らかな鍵面と短い押し戻りを残し、硬い段差や過剰な厚みを取り除く。 */
export default function PianoCommand(props:CommandProps) {
 return <CommandView {...props} skin="piano-command" />;
}
