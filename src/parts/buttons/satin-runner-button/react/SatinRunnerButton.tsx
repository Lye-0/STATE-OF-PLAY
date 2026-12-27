'use client';
import React, {forwardRef} from 'react';
import {ActionButtonView,type ActionButtonProps} from '../../../../shared/action-button-view';
import '../styles.css';
export type {ActionButtonProps} from '../../../../shared/action-button-view';
/** サテンのハイライトが押す位置まで流れて小さな結び目になる。 */
const SatinRunnerButton=forwardRef<HTMLButtonElement,ActionButtonProps>(function SatinRunnerButton({className='',icon,...props},ref){
 return <ActionButtonView {...props} ref={ref} icon={icon ?? <svg viewBox="0 0 24 24" fill="none"><path d="M12 12Q1 -4 2 10T12 12Q23 -4 22 10T12 12M12 12 7 21M12 12 17 21"/></svg>} className={`sop-satin-runner-button ${className}`}/>;
});
export default SatinRunnerButton;
