'use client';
import React from 'react';
import {PopupView,type PopupProps} from '../../../../shared/popup-view';
import '../styles.css';
export type {PopupProps} from '../../../../shared/popup-view';
/** 時刻を横に並べて素早く選ぶ。 */
export default function NightTaskDialog({className='',...props}:PopupProps){return <PopupView {...props} className={`sop-night-task-dialog ${className}`}/>;}
