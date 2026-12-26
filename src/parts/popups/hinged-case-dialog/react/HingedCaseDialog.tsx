'use client';
import React from 'react';
import {PopupView,type PopupProps} from '../../../../shared/popup-view';
import '../styles.css';
export type {PopupProps} from '../../../../shared/popup-view';
/** 革のケースが蝶番から開く。 */
export default function HingedCaseDialog({className='',...props}:PopupProps){return <PopupView {...props} className={`sop-hinged-case-dialog ${className}`}/>;}
