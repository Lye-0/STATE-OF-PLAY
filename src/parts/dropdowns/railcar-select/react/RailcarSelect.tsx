'use client';
import React from 'react';
import {SelectView,type SelectProps} from '../../../../shared/select-view';
import '../styles.css';
export type {SelectProps,SelectItem} from '../../../../shared/select-view';
/** 発車時刻と駅名を路線図に沿って読む乗車券。 */
export default function RailcarSelect({className='',...props}:SelectProps){
 return <SelectView {...props} data-print="" className={`sop-railcar-select ${className}`}/>;
}
