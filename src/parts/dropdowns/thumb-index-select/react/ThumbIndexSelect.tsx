'use client';
import React from 'react';
import {SelectView,type SelectProps} from '../../../../shared/select-view';
import '../styles.css';
export type {SelectProps,SelectItem} from '../../../../shared/select-view';
/** 指を掛けた索引だけが紙端からせり出す。 */
export default function ThumbIndexSelect({className='',...props}:SelectProps){
 return <SelectView {...props} data-print="" className={`sop-thumb-index-select ${className}`}/>;
}
