'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** 明快な塗りと余白で更新通知を確認。 */
const EssentialCheck=forwardRef<HTMLInputElement,CheckboxProps>(function EssentialCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-essential-check ${className}`}/>;});
export default EssentialCheck;
