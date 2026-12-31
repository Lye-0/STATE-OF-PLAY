'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** メールの説明と設定名に明確な強弱を付ける。 */
const TwoLineCheck=forwardRef<HTMLInputElement,CheckboxProps>(function TwoLineCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-two-line-check ${className}`}/>;});
export default TwoLineCheck;
