'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as CradleCommandProps };
/** 実候補を横へ送るリール。選択した面へ視線とスクロールが自然に寄る。 */
export default function CradleCommand(props:CommandProps) {
 return <CommandView {...props} skin="cradle-command" />;
}
