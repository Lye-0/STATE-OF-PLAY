'use client';
import React from 'react';
import {AccordionView,type AccordionProps} from '../../../../shared/accordion-view';
import '../styles.css';
export type {AccordionProps,AccordionItem} from '../../../../shared/accordion-view';
/** 切り欠きの位置で検査項目を示す。 */
export default function NotchedAccordion({className='',...props}:AccordionProps){
 return <AccordionView {...props} className={`sop-notched-accordion ${className}`}/>;
}
