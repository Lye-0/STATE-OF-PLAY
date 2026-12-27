'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 縫い目のステッチが左から右へ継ぎ目を閉じる。 */
const SutureButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function SutureButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M9 8 13 4a5 5 0 0 1 7 7l-4 4M15 16l-4 4a5 5 0 0 1-7-7l4-4M8 16l8-8"/></svg>} className={`sop-suture-button ${className}`}/>;
});
export default SutureButton;
