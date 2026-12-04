'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ConstellationCommandProps };
/** 実候補の接点を辿る探索図。選択した候補から子階層がひらき、検索で残る点も連続した道へ組み直される。 */
export default function ConstellationCommand(props:CommandProps) {
 return <CommandView {...props} skin="constellation-command" />;
}
