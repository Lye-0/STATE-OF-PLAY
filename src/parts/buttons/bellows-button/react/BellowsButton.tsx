'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 休符のような六本の線が音量に合わせて波形を作る。 */
const BellowsButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function BellowsButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M7 4 20 12 7 20Z"/></svg>} className={`sop-bellows-button ${className}`}/>;
});
export default BellowsButton;
