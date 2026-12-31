'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 点字のような小さな光が左から順に浮かび上がる。 */
const BrailleEdgeButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function BrailleEdgeButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M5 10h14v11H5ZM9 10V7a4 4 0 0 1 8 0"/></svg>} className={`sop-braille-edge-button ${className}`}/>;
});
export default BrailleEdgeButton;
