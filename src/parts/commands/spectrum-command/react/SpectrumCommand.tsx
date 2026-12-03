'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as SpectrumCommandProps };
/** 実際の分類ごとに二列の屈折コマンドキーを組み、実ショートカットと候補本文が同じ光の面に浮かぶコマンドパレット。 */
export default function SpectrumCommand(props:CommandProps) {
 return <CommandView {...props} skin="spectrum-command" />;
}
