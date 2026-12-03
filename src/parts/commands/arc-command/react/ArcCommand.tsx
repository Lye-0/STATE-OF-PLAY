'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ArcCommandProps };
/** 実検索を下部の静かなドックへ置き、候補を上の広い面へ展開するコマンド。丸い屋根や厚いキーを廃し、開いた空間と滑らかな選択で読む。 */
export default function ArcCommand(props:CommandProps) {
 return <CommandView {...props} skin="arc-command" />;
}
