'use client';
import React from 'react';
import {SelectView,type SelectProps} from '../../../../shared/select-view';
import '../styles.css';
export type {SelectProps,SelectItem} from '../../../../shared/select-view';
/** 字幕の見本が折り返して表に出る言語メニュー。 */
export default function FoldingCaptionSelect({className='',...props}:SelectProps){
 return <SelectView {...props} data-print="" className={`sop-folding-caption-select ${className}`}/>;
}
