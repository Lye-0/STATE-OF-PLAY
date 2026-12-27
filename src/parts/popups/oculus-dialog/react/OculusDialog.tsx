'use client';
import React from 'react';
import {PopupView,type PopupProps} from '../../../../shared/popup-view';
import '../styles.css';
export type {PopupProps} from '../../../../shared/popup-view';
/** 影が弧を描いて退き、星空に浮かぶ月が満ちる。 */
export default function OculusDialog({className='',...props}:PopupProps){return <PopupView {...props} className={`sop-oculus-dialog ${className}`}/>;}
