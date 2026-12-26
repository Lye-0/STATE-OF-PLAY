'use client';
import React from 'react';
import {SelectView,type SelectProps} from '../../../../shared/select-view';
import '../styles.css';
export type {SelectProps,SelectItem} from '../../../../shared/select-view';
/** 比率と用途を二段組で照合する写真フォーマット。 */
export default function TwinColumnSelect({className='',...props}:SelectProps){
 return <SelectView {...props} data-print="" className={`sop-twin-column-select ${className}`}/>;
}
