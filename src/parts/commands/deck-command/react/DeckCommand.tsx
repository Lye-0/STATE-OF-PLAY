'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as DeckCommandProps };
/** 実分類の薄い翼が、選択した候補へ向けて開く。分類と候補を一つの立体デッキとして読む。 */
export default function DeckCommand(props:CommandProps) {
 return <CommandView {...props} skin="deck-command" />;
}
