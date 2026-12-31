'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 硫黄色の矢印の後ろで二つの山形が前に送り出される。 */
const ArrowheadButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function ArrowheadButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>} className={`sop-arrowhead-button ${className}`}/>;
});
export default ArrowheadButton;
