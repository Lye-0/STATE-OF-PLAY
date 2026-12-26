'use client';
import React from 'react';
import {PopupView,type PopupProps} from '../../../../shared/popup-view';
import '../styles.css';
export type {PopupProps} from '../../../../shared/popup-view';
/** 月齢を選ぶと影が滑り月が満ちる。 */
export default function OculusDialog({className='',...props}:PopupProps){return <PopupView {...props} className={`sop-oculus-dialog ${className}`}/>;}
