'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 折れ目が中央から沈み、受け皿に矢印が降りる。 */
const InvertedRidgeButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function InvertedRidgeButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>} className={`sop-inverted-ridge-button ${className}`}/>;
});
export default InvertedRidgeButton;
