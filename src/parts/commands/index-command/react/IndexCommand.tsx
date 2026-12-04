'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as IndexCommandProps };
/** 温かな索引面に実際の順序と候補を揃えるコマンド。枠や色帯を増やさず、活字・余白・選択の薄い陰影で読む。 */
export default function IndexCommand(props:CommandProps) {
 return <CommandView {...props} skin="index-command" />;
}
