'use client';
import React from 'react';
import {PopupView,type PopupProps} from '../../../../shared/popup-view';
import '../styles.css';
export type {PopupProps} from '../../../../shared/popup-view';
/** リンクの有効範囲を簡潔にまとめる。 */
export default function EssentialDialog({className='',...props}:PopupProps){return <PopupView {...props} className={`sop-essential-dialog ${className}`}/>;}
