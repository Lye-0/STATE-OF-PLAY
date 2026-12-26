'use client';
import React from 'react';
import {SelectView,type SelectProps} from '../../../../shared/select-view';
import '../styles.css';
export type {SelectProps,SelectItem} from '../../../../shared/select-view';
/** 宛先の説明を残して誤送信を防ぐ返信設定。 */
export default function WarmFormSelect({className='',...props}:SelectProps){
 return <SelectView {...props} data-print="" className={`sop-warm-form-select ${className}`}/>;
}
