'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 斜めの分光面が右から入り、青と桃色の境界が動く。 */
const PrismaticCutButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function PrismaticCutButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M12 2Q12 12 22 12Q12 12 12 22Q12 12 2 12Q12 12 12 2Z"/></svg>} className={`sop-prismatic-cut-button ${className}`}/>;
});
export default PrismaticCutButton;
