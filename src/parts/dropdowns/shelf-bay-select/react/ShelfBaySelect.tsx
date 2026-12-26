'use client';
import React from 'react';
import {SelectView,type SelectProps} from '../../../../shared/select-view';
import '../styles.css';
export type {SelectProps,SelectItem} from '../../../../shared/select-view';
/** 背表紙が手前へ起きる書架の行き先。 */
export default function ShelfBaySelect({className='',...props}:SelectProps){
 return <SelectView {...props} data-print="" className={`sop-shelf-bay-select ${className}`}/>;
}
