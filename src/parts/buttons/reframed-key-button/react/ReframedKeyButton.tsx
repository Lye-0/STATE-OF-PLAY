'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 四隅のファインダーが文字の周りにピントを合わせる。 */
const ReframedKeyButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function ReframedKeyButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M7 3v14h14M3 7h14v14"/></svg>} className={`sop-reframed-key-button ${className}`}/>;
});
export default ReframedKeyButton;
