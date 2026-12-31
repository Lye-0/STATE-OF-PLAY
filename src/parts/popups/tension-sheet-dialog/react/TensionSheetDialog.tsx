'use client';
import React from 'react';
import {PopupView,type PopupProps} from '../../../../shared/popup-view';
import '../styles.css';
export type {PopupProps} from '../../../../shared/popup-view';
/** 波の周期に応じて37本のバーが滑らかに新しい波形を結ぶ。 */
export default function TensionSheetDialog({className='',...props}:PopupProps){return <PopupView {...props} className={`sop-tension-sheet-dialog ${className}`}/>;}
