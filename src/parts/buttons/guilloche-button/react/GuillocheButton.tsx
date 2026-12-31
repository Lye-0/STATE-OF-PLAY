'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 細く編んだ金のロゼットが回って招待状に箔を押す。 */
const GuillocheButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function GuillocheButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M12 2Q12 12 22 12Q12 12 12 22Q12 12 2 12Q12 12 12 2Z"/></svg>} className={`sop-guilloche-button ${className}`}/>;
});
export default GuillocheButton;
