'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as SteppedListCommandProps };
/** 選択した実候補が自分の余白を押しひらく。隣の操作面も幅を譲りながら、同じ場に残る可変組版。 */
export default function SteppedListCommand(props:CommandProps) {
 return <CommandView {...props} skin="stepped-list-command" />;
}
