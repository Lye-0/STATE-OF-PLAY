'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** 鍵穴の周囲で青い二枚の扉が開き、奥から白い光が届く。 */
const HingedEscutcheonButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function HingedEscutcheonButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M12 4v16M4 12h16"/></svg>} className={`sop-hinged-escutcheon-button ${className}`}/>;
});
export default HingedEscutcheonButton;
