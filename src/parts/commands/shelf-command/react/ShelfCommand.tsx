'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ShelfCommandProps };
/** 分類棚に沿って実候補がひらく。選んだ棚は手前へ寄り、分類で絞ると同じ位置から操作面が組み替わる。 */
export default function ShelfCommand(props:CommandProps) {
 return <CommandView groupNavigation="tabs" {...props} skin="shelf-command" />;
}
