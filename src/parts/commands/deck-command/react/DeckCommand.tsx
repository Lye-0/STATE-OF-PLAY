'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as DeckCommandProps };
/** 実分類ごとの薄い面を重ね、選択が滑らかな光量差として現れるコマンド。硬い厚みや傾斜をなくし、静かな奥行きで読む。 */
export default function DeckCommand(props:CommandProps) {
 return <CommandView {...props} skin="deck-command" />;
}
