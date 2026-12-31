'use client';
import React from 'react';
import {SelectView,type SelectProps} from '../../../../shared/select-view';
import '../styles.css';
export type {SelectProps,SelectItem} from '../../../../shared/select-view';
/** 公開範囲の違いを細い枠で区切る共有設定。 */
export default function OutlineRowSelect({className='',...props}:SelectProps){
 return <SelectView {...props} data-print="" className={`sop-outline-row-select ${className}`}/>;
}
