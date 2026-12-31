'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 本棚の端で傾いていた一冊がほかの背表紙の隣に収まる。 */
const BookendButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function BookendButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M12 4v16M4 12h16"/></svg>} className={`sop-bookend-button ${className}`}/>;
});
export default BookendButton;
