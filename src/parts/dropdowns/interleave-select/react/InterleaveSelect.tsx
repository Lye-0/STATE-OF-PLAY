'use client';
import React from 'react';
import {SelectView,type SelectProps} from '../../../../shared/select-view';
import '../styles.css';
export type {SelectProps,SelectItem} from '../../../../shared/select-view';
/** ずれて重なる二枚の色面が候補に合わせて一つになる。 */
export default function InterleaveSelect({className='',...props}:SelectProps){
 return <SelectView {...props} data-print="" className={`sop-interleave-select ${className}`}/>;
}
