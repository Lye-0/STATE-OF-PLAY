'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 小さなツールバーで余白を横に取りすぎない。 */
const CompactToolbarButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function CompactToolbarButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4L19 6"/></svg>} className={`sop-compact-toolbar-button ${className}`}/>;
});
export default CompactToolbarButton;
