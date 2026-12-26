'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** ミシン目の入った控えを切り分ける。 */
const PerforatedCheck=forwardRef<HTMLInputElement,CheckboxProps>(function PerforatedCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-perforated-check ${className}`}/>;});
export default PerforatedCheck;
