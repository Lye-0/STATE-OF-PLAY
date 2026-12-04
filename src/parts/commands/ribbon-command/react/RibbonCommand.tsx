'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as RibbonCommandProps };
/** 実分類の帯が横へほどけ、候補の操作面が同じ帯の上を流れる。検索と矢印選択も帯の送りに連動する。 */
export default function RibbonCommand(props:CommandProps) {
 return <CommandView {...props} skin="ribbon-command" />;
}
