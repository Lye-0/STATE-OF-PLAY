'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as MonogramCommandProps };
/** 箱を取り去り、操作名そのものを選ぶ動的組版。選択した言葉の字間と基準線が整い、周囲の余白も読み替わる。 */
export default function MonogramCommand(props:CommandProps) {
 return <CommandView {...props} skin="monogram-command" />;
}
