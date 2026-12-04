'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as BayWindowCommandProps };
/** 実候補を窓の曲面に沿って送る。選択した言葉は手前の読取窓へ向き、前後の面は同じ視野に残る。 */
export default function BayWindowCommand(props:CommandProps) {
 return <CommandView {...props} skin="bay-window-command" />;
}
