'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 二枚の紙の翼が開いて矢印と同じ方向へ向かう。 */
const FoldedFinButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function FoldedFinButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>} className={`sop-folded-fin-button ${className}`}/>;
});
export default FoldedFinButton;
