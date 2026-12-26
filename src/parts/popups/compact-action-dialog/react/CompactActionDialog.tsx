'use client';
import React from 'react';
import {PopupView,type PopupProps} from '../../../../shared/popup-view';
import '../styles.css';
export type {PopupProps} from '../../../../shared/popup-view';
/** 複製対象を短く示すコンパクトな確認。 */
export default function CompactActionDialog({className='',...props}:PopupProps){return <PopupView {...props} className={`sop-compact-action-dialog ${className}`}/>;}
