'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as MonogramCommandProps };
/** 実候補を不均等な活字面へ組む。文字の大小と空白で選択のリズムを作る。 */
export default function MonogramCommand(props:CommandProps) {
 return <CommandView {...props} skin="monogram-command" />;
}
