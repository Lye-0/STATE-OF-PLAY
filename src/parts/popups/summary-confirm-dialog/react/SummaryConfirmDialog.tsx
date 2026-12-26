'use client';
import React from 'react';
import {PopupView,type PopupProps} from '../../../../shared/popup-view';
import '../styles.css';
export type {PopupProps} from '../../../../shared/popup-view';
/** 時間と人数を左右で照合して確認。 */
export default function SummaryConfirmDialog({className='',...props}:PopupProps){return <PopupView {...props} className={`sop-summary-confirm-dialog ${className}`}/>;}
