'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** 両側の留め具で中央の印を固定。 */
const ClaspCheck=forwardRef<HTMLInputElement,CheckboxProps>(function ClaspCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-clasp-check ${className}`}/>;});
export default ClaspCheck;
