'use client';
import React from 'react';
import {PopupView,type PopupProps} from '../../../../shared/popup-view';
import '../styles.css';
export type {PopupProps} from '../../../../shared/popup-view';
/** 幕の間から舞台照明が広がる。 */
export default function ProsceniumDialog({className='',...props}:PopupProps){return <PopupView {...props} className={`sop-proscenium-dialog ${className}`}/>;}
