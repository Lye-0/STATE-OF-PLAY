'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ApertureCommandProps };
/** 検索から候補の島へ、選択から実行へ。実候補が配列を変えながら浮遊するコマンドの星図。 */
export default function ApertureCommand(props:CommandProps) {
 return <CommandView {...props} skin="aperture-command" />;
}
