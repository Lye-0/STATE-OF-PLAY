'use client';
import React from 'react';
import {SelectView,type SelectProps} from '../../../../shared/select-view';
import '../styles.css';
export type {SelectProps,SelectItem} from '../../../../shared/select-view';
/** 受け取り時刻をラベルと並べて比較できる通知設定。 */
export default function EverydaySelect({className='',...props}:SelectProps){
 return <SelectView {...props} data-print="" className={`sop-everyday-select ${className}`}/>;
}
