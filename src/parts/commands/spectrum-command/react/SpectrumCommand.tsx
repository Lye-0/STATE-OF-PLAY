'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as SpectrumCommandProps };
/** 実分類を縦の列として並べ、列ごとの密度で候補を読む。 */
export default function SpectrumCommand(props:CommandProps) {
 return <CommandView {...props} skin="spectrum-command" />;
}
