'use client';
import React from 'react';
import {SelectView,type SelectProps} from '../../../../shared/select-view';
import '../styles.css';
export type {SelectProps,SelectItem} from '../../../../shared/select-view';
/** 行高の数値と名前を一行に整理した表示設定。 */
export default function DenseListSelect({className='',...props}:SelectProps){
 return <SelectView {...props} data-print="" className={`sop-dense-list-select ${className}`}/>;
}
