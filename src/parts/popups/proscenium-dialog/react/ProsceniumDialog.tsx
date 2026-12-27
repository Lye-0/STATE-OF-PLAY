'use client';
import React from 'react';
import {PopupView,type PopupProps} from '../../../../shared/popup-view';
import '../styles.css';
export type {PopupProps} from '../../../../shared/popup-view';
/** 舞台を囲む客席の弧が選んだフロアだけ琥珀色に灯る。 */
export default function ProsceniumDialog({className='',...props}:PopupProps){return <PopupView {...props} className={`sop-proscenium-dialog ${className}`}/>;}
