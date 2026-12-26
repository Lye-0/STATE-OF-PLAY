'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** 余白を広く取った丸い確認欄。 */
const WarmOptionCheck=forwardRef<HTMLInputElement,CheckboxProps>(function WarmOptionCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-warm-option-check ${className}`}/>;});
export default WarmOptionCheck;
