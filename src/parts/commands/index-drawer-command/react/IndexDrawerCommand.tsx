'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as IndexDrawerCommandProps };
/** 分類の小口から実候補の引き出しへ。検索欄は保持端に残り、選択した候補の面がすべり出すインデックス。 */
export default function IndexDrawerCommand(props:CommandProps) {
 return <CommandView groupNavigation="rail" {...props} skin="index-drawer-command" />;
}
