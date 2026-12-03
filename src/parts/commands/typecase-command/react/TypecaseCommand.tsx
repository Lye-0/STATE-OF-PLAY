'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as TypecaseCommandProps };
/** 実分類ごとの活字を非対称の区画へ組むコマンド。温かな明色面に分類と操作のまとまりを作り、狭幅では全文を読める一列へ戻す。 */
export default function TypecaseCommand(props:CommandProps) {
 return <CommandView {...props} skin="typecase-command" />;
}
