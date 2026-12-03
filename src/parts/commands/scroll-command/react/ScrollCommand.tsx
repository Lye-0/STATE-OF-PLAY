'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ScrollCommandProps };
/** 実候補の本文が余白注と一緒に起きる、小さな編集紙面。選択のたびに本文と注の間が呼吸する。 */
export default function ScrollCommand(props:CommandProps) {
 return <CommandView {...props} skin="scroll-command" />;
}
