'use client';
import React from 'react';
import {CommandView,type CommandProps} from '../../../../shared/workbench/command-view';
import '../styles.css';
export type { CommandProps as DispatchCommandProps };
/** 深い青の金属面に実際の検索口と分類を刻み、選択した操作の背面だけに電圧色の境界が走るコマンドパレット。 */
export default function DispatchCommand(props:CommandProps) {
 return <CommandView {...props} skin="dispatch-command" />;
}
