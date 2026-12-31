'use client';
import React from 'react';
import {SelectView,type SelectProps} from '../../../../shared/select-view';
import '../styles.css';
export type {SelectProps,SelectItem} from '../../../../shared/select-view';
/** 六角形の倍率表示が回転して正面を向く描画設定。 */
export default function HexBolsterSelect({className='',...props}:SelectProps){
 return <SelectView {...props} data-print="" className={`sop-hex-bolster-select ${className}`}/>;
}
