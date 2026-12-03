'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as IndexDrawerCommandProps };
/** 実分類を左のナビゲーションへ、候補を独立した引き出し列へ置くコマンド。実分類の切替で必要な候補へ移り、静かな操作面で選ぶ。 */
export default function IndexDrawerCommand(props:CommandProps) {
 return <CommandView groupNavigation="rail" {...props} skin="index-drawer-command" />;
}
