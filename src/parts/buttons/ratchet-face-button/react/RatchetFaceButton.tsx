'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 回転目盛りが一段進み、朱の指針が角度を示す。 */
const RatchetFaceButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function RatchetFaceButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M12 4v16M4 12h16"/></svg>} className={`sop-ratchet-face-button ${className}`}/>;
});
export default RatchetFaceButton;
