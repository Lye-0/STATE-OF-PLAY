'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as TicketContextProps };
/** 半券の端にバーコードを残した入場券。入場時に最初に使う操作を大きな一枚の券にする。 */
export default function TicketContext(props:ContextProps) {
 return <ContextView {...props} className={`wb-edition ${props.className??''}`} skin="ticket-context" />;
}
