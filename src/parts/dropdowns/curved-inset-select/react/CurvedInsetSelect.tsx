'use client';
import React from 'react';
import {SelectView,type SelectProps} from '../../../../shared/select-view';
import '../styles.css';
export type {SelectProps,SelectItem} from '../../../../shared/select-view';
/** 音の広がりを同心円で示す残響の選択。 */
export default function CurvedInsetSelect({className='',...props}:SelectProps){
 return <SelectView {...props} data-print="" className={`sop-curved-inset-select ${className}`}/>;
}
