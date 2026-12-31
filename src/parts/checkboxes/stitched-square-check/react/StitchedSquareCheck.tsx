'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** 型紙の縫い代を内側の実線と外側の破線で示す。 */
const StitchedSquareCheck=forwardRef<HTMLInputElement,CheckboxProps>(function StitchedSquareCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-stitched-square-check ${className}`}/>;});
export default StitchedSquareCheck;
