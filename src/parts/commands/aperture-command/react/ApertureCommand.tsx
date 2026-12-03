'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ApertureCommandProps };
/** 静かな青灰色の操作片が不規則な余白に浮かぶコマンド。検索と文字は鮮明に、微かな浮遊と押し戻りで操作を伝える。 */
export default function ApertureCommand(props:CommandProps) {
 return <CommandView {...props} skin="aperture-command" />;
}
