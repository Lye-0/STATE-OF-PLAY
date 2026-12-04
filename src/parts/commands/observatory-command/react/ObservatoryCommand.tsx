'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ObservatoryCommandProps };
/** 選択位置を軸に実候補の読み面が起き上がる。前後の言葉も同じ曲面に残り、焦点の移動を追えるドラム。 */
export default function ObservatoryCommand(props:CommandProps) {
 return <CommandView {...props} skin="observatory-command" />;
}
