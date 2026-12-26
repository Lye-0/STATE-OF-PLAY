'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** 蔵書票に栞が降りてくる。 */
const BookplateCheck=forwardRef<HTMLInputElement,CheckboxProps>(function BookplateCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-bookplate-check ${className}`}/>;});
export default BookplateCheck;
