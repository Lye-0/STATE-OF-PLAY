'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** 斜めに切った活字板が正面を向く。 */
const ObliqueCheck=forwardRef<HTMLInputElement,CheckboxProps>(function ObliqueCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-oblique-check ${className}`}/>;});
export default ObliqueCheck;
