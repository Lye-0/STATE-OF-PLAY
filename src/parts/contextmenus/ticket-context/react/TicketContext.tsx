'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as TicketContextProps };
/** 切符を左右に分け、右の半券に移動操作を配置する。下半分は状態の確認に使う。 */
export default function TicketContext(props:ContextProps) {
 return <ContextView {...props} skin="ticket-context" />;
}
