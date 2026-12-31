'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 長い欧文を一行で組める幅を使い狭い時だけ均等に折り返す。 */
const VelvetButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function VelvetButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>} className={`sop-velvet-button ${className}`}/>;
});
export default VelvetButton;
