'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as CabledCommandProps };
/** 親の接点から子候補へ読取面が伸びる。祖先へ戻る操作も同じ縦の接続へ収まる、小さなケーブル図。 */
export default function CabledCommand(props:CommandProps) {
 return <CommandView hierarchyPreview {...props} skin="cabled-command" />;
}
