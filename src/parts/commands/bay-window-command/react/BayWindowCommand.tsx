'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as BayWindowCommandProps };
/** 実分類名を右の細い索引面へ置き、候補を左の広い窓に読むコマンド。明るい灰青と、列の関係だけで軽やかな構図を作る。 */
export default function BayWindowCommand(props:CommandProps) {
 return <CommandView {...props} skin="bay-window-command" />;
}
