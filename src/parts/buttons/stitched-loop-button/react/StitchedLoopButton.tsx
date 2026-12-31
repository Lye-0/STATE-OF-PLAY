'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 赤い糸で留めた栞が紙の上に下りてくる。 */
const StitchedLoopButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function StitchedLoopButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M5 4h14v17l-7-5-7 5Z"/></svg>} className={`sop-stitched-loop-button ${className}`}/>;
});
export default StitchedLoopButton;
