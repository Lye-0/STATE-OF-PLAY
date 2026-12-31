'use client';
import React from 'react';
import {PopupView,type PopupProps} from '../../../../shared/popup-view';
import '../styles.css';
export type {PopupProps} from '../../../../shared/popup-view';
/** 光を拾う器の釉薬が、白磁から青磁、飴釉へ選んだ色に染まる。 */
export default function CeramicBasinDialog({className='',...props}:PopupProps){return <PopupView {...props} motionArt={<span className="sop-popup-material" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>} className={`sop-ceramic-basin-dialog ${className}`}/>;}
