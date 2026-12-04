'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as PressboardCommandProps };
/** 選んだ操作の面積がひらき、隣接する面の支持も一緒にたわむ。六つの実候補でできた弾性ベッド。 */
export default function PressboardCommand(props:CommandProps) {
 return <CommandView {...props} skin="pressboard-command" />;
}
