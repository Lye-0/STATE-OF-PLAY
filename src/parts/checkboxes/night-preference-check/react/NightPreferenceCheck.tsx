'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** 三日月の陰から選択印を浮かべる。 */
const NightPreferenceCheck=forwardRef<HTMLInputElement,CheckboxProps>(function NightPreferenceCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-night-preference-check ${className}`}/>;});
export default NightPreferenceCheck;
