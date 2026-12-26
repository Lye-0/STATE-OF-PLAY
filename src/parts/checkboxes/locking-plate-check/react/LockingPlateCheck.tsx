'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** 施錠時に上部の金具が下がる。 */
const LockingPlateCheck=forwardRef<HTMLInputElement,CheckboxProps>(function LockingPlateCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-locking-plate-check ${className}`}/>;});
export default LockingPlateCheck;
