'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as BookplateCommandProps };
/** 実際のコマンド順・操作名・説明・件数を青い活字ポスターとして組み、選択された一行だけを白い印刷面へ反転するコマンドパレット。 */
export default function BookplateCommand(props:CommandProps) {
 return <CommandView {...props} skin="bookplate-command" />;
}
