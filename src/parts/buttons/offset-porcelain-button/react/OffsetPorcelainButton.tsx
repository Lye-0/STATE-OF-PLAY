'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 斜めにずれた二枚の青い版が印刷位置へ吸い付く。 */
const OffsetPorcelainButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function OffsetPorcelainButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M8 3h13v13H8ZM4 8H3v13h13v-1"/></svg>} className={`sop-offset-porcelain-button ${className}`}/>;
});
export default OffsetPorcelainButton;
