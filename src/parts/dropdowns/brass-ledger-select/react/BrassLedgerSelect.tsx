'use client';
import React from 'react';
import {SelectView,type SelectProps} from '../../../../shared/select-view';
import '../styles.css';
export type {SelectProps,SelectItem} from '../../../../shared/select-view';
/** 真鍮の貸出票に日数を打刻し、候補を辿ると二重罫が伸びる。 */
export default function BrassLedgerSelect({className='',...props}:SelectProps){
 return <SelectView {...props} data-print="" className={`sop-brass-ledger-select ${className}`}/>;
}
