'use client';
import React from 'react';
import {PopupView,type PopupProps} from '../../../../shared/popup-view';
import '../styles.css';
export type {PopupProps} from '../../../../shared/popup-view';
/** 本のノドを軸に左右の紙面が揃う。 */
export default function BifoldDialog({className='',...props}:PopupProps){return <PopupView {...props} className={`sop-bifold-dialog ${className}`}/>;}
