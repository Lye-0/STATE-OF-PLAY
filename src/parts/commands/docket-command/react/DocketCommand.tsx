'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as DocketCommandProps };
/** 実分類の欄外と、そこからひらく操作名の編纂紙面。選択した項目の余白が伸び、次の候補が同じ綴じへ収まる。 */
export default function DocketCommand(props:CommandProps) {
 return <CommandView {...props} skin="docket-command" />;
}
