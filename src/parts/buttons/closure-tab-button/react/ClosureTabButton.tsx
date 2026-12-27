'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 封蝋のような円い留め具が回り、封筒の上蓋が開く。 */
const ClosureTabButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function ClosureTabButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M3 11 21 3l-7 18-3-7ZM11 14 21 3"/></svg>} className={`sop-closure-tab-button ${className}`}/>;
});
export default ClosureTabButton;
