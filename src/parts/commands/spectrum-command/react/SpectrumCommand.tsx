'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as SpectrumCommandProps };
/** 六つの実候補が薄いスラットになり、選択した帯だけが横へひらく。隣の帯も幅を譲る、静かな周波数盤。 */
export default function SpectrumCommand(props:CommandProps) {
 return <CommandView {...props} skin="spectrum-command" />;
}
