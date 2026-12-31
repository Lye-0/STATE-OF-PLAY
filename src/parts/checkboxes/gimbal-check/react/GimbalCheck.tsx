'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** 傾いた環が水平軸に収束する。 */
const GimbalCheck=forwardRef<HTMLInputElement,CheckboxProps>(function GimbalCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-gimbal-check ${className}`}/>;});
export default GimbalCheck;
