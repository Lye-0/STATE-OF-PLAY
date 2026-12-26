'use client';
import React from 'react';
import {SelectView,type SelectProps} from '../../../../shared/select-view';
import '../styles.css';
export type {SelectProps,SelectItem} from '../../../../shared/select-view';
/** 欄外の校正記号と縦罫で注釈先を辿る。 */
export default function MarginaliaSelect({className='',...props}:SelectProps){
 return <SelectView {...props} data-print="" className={`sop-marginalia-select ${className}`}/>;
}
