'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as BayWindowCommandProps };
/** 琥珀と青緑の施釉面で実際の候補を組み、選択した候補の背面が波打つように面を返すコマンド。 */
export default function BayWindowCommand(props:CommandProps) {
 return <CommandView {...props} skin="bay-window-command" />;
}
