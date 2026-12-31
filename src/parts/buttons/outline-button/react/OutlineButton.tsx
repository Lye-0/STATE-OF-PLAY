'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 細い枠を明るくして暗い背景に埋もれにくくする。 */
const OutlineButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function OutlineButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>} className={`sop-outline-button ${className}`}/>;
});
export default OutlineButton;
