'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** 帯が輪に沿って締まる。 */
const SaddleLoopCheck=forwardRef<HTMLInputElement,CheckboxProps>(function SaddleLoopCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-saddle-loop-check ${className}`}/>;});
export default SaddleLoopCheck;
