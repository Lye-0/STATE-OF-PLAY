'use client';
import React,{forwardRef} from 'react';
import {CheckboxView,type CheckboxProps} from '../../../../shared/checkbox-view';
import '../styles.css';
export type {CheckboxProps} from '../../../../shared/checkbox-view';
/** 半券の端が折れて入場済みの印になる。 */
const FoldedTicketCheck=forwardRef<HTMLInputElement,CheckboxProps>(function FoldedTicketCheck({className='',...props},ref){return <CheckboxView {...props} ref={ref} className={`sop-folded-ticket-check ${className}`}/>;});
export default FoldedTicketCheck;
