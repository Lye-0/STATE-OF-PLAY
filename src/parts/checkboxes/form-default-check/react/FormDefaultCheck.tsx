'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** 同意操作を読みやすい二行にまとめる。 */
const FormDefaultCheck=forwardRef<HTMLInputElement,CheckboxProps>(function FormDefaultCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-form-default-check ${className}`}/>;});
export default FormDefaultCheck;
