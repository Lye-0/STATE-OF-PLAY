'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ObservatoryCommandProps };
/** 実際の操作名を大きな発光活字として黒い表示窓へ刻み、補足と実ショートカットが琥珀の操作面を支えるコマンドパレット。 */
export default function ObservatoryCommand(props:CommandProps) {
 return <CommandView {...props} skin="observatory-command" />;
}
