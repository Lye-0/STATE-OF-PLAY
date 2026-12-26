'use client';
import React from 'react';
import {PopupView,type PopupProps} from '../../../../shared/popup-view';
import '../styles.css';
export type {PopupProps} from '../../../../shared/popup-view';
/** 張力の違いを示す波が左右に伸びる。 */
export default function TensionSheetDialog({className='',...props}:PopupProps){return <PopupView {...props} className={`sop-tension-sheet-dialog ${className}`}/>;}
