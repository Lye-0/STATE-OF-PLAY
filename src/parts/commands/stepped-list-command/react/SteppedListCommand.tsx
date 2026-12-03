'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as SteppedListCommandProps };
/** 実際に選択した操作の説明を下段で読む、候補と読書面の二段構成。 */
export default function SteppedListCommand(props:CommandProps) {
 return <CommandView {...props} skin="stepped-list-command" />;
}
