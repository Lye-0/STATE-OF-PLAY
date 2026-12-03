'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ReceiptCommandProps };
/** 実コマンドを静かな明色の読み取り票へ組むコマンド。太い黒いキーを外し、実shortcut・名前・結果を端正な等幅のリズムで照合する。 */
export default function ReceiptCommand(props:CommandProps) {
 return <CommandView {...props} skin="receipt-command" />;
}
