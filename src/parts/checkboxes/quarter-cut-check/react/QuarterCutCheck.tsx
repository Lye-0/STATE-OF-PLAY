'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** 円弧が四隅へ開いて余白を作る。 */
const QuarterCutCheck=forwardRef<HTMLInputElement,CheckboxProps>(function QuarterCutCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-quarter-cut-check ${className}`}/>;});
export default QuarterCutCheck;
