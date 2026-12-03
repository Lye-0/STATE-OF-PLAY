'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as TicketContextProps };
/** 実操作を一枚の静かな切符面へ読むメニュー。控えめな端と活字のリズムを保ち、選択は薄い陰影と短い押し応答で伝える。 */
export default function TicketContext(props:ContextProps) {
 return <ContextView {...props} skin="ticket-context" />;
}
