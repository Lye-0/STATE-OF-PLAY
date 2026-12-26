'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** 柔らかな外周が押し込まれて楕円から正円に戻る。 */
const CushionCheck=forwardRef<HTMLInputElement,CheckboxProps>(function CushionCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-cushion-check ${className}`}/>;});
export default CushionCheck;
