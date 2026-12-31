'use client';
import React from 'react';
import {AccordionView,type AccordionProps} from '../../../../shared/accordion-view';
import '../styles.css';
export type {AccordionProps,AccordionItem} from '../../../../shared/accordion-view';
/** 権限の要点を短い段落で確認。 */
export default function GroupedSettingsFold({className='',...props}:AccordionProps){
 return <AccordionView {...props} className={`sop-grouped-settings-fold ${className}`}/>;
}
