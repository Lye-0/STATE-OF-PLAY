'use client';
import React from 'react';
import {PopupView,type PopupProps} from '../../../../shared/popup-view';
import '../styles.css';
export type {PopupProps} from '../../../../shared/popup-view';
/** 道具を選ぶたび、革の差し込み口から真鍮の道具が持ち上がる。 */
export default function HingedCaseDialog({className='',...props}:PopupProps){return <PopupView {...props} className={`sop-hinged-case-dialog ${className}`}/>;}
