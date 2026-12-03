'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as BlueprintCommandProps };
/** 実分類と候補を読む可変図面。各分類の接続から候補がひらき、階層を辿ると次の図が同じ接点から現れる。 */
export default function BlueprintCommand(props:CommandProps) {
 return <CommandView {...props} skin="blueprint-command" />;
}
