'use client';
import React from 'react';
import {PopupView,type PopupProps} from '../../../../shared/popup-view';
import '../styles.css';
export type {PopupProps} from '../../../../shared/popup-view';
/** 綴じる方向を切り替えると一枚の紙が背を軸に反対側へめくれる。 */
export default function BifoldDialog({className='',...props}:PopupProps){return <PopupView {...props} className={`sop-bifold-dialog ${className}`}/>;}
