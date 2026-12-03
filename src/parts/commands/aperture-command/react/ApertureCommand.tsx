'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ApertureCommandProps };
/** 実際の候補数と順序で操作片を虹彩状に配置し、中央に現在の実分類を示すコマンドパレット。長文や多数項目は一覧へ、狭幅はキーの二列へ切り替わる。 */
export default function ApertureCommand(props:CommandProps) {
 return <CommandView {...props} skin="aperture-command" />;
}
