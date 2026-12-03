'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as CradleCommandProps };
/** 実候補を横へ送る可動リール。選択した面が起き上がり、前後の面が焦点を支える。ドラッグも矢印選択も同じ送りに結びつく。 */
export default function CradleCommand(props:CommandProps) {
 return <CommandView {...props} skin="cradle-command" />;
}
