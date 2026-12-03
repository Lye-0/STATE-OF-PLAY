'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ObservatoryCommandProps };
/** 深い無彩色の面へ実コマンド名を大きく組む読取盤。記号や飾りの模型を外し、実際の言葉と静かに移る選択面を主役にする。 */
export default function ObservatoryCommand(props:CommandProps) {
 return <CommandView {...props} skin="observatory-command" />;
}
