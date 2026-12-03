'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ShelfCommandProps };
/** 実分類を切り替える小さな棚を持つコマンド。実際の候補群を絞り込み、広い読取面と滑らかな選択で検索から実行へつなぐ。 */
export default function ShelfCommand(props:CommandProps) {
 return <CommandView groupNavigation="tabs" {...props} skin="shelf-command" />;
}
