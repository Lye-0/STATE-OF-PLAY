'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as ObliqueActionCommandProps };
/** 実際の候補を斜めに切り出した紫とレモン色の舞台へ載せ、選択に合わせて背面の角度が反転するコマンド。 */
export default function ObliqueActionCommand(props:CommandProps) {
 return <CommandView {...props} skin="oblique-action-command" />;
}
