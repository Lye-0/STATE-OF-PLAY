'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as TypecaseCommandProps };
/** 実候補の活字面が選択に合わせて組み替わる。大小の字面と小口を持つ、小さな可動タイプケース。 */
export default function TypecaseCommand(props:CommandProps) {
 return <CommandView {...props} skin="typecase-command" />;
}
