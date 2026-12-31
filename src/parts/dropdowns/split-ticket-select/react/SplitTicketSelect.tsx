'use client';
import React from 'react';
import {SelectView,type SelectProps} from '../../../../shared/select-view';
import '../styles.css';
export type {SelectProps,SelectItem} from '../../../../shared/select-view';
/** 開演の数字と開場案内を切り離した半券。 */
export default function SplitTicketSelect({className='',...props}:SelectProps){
 return <SelectView {...props} data-print="" className={`sop-split-ticket-select ${className}`}/>;
}
