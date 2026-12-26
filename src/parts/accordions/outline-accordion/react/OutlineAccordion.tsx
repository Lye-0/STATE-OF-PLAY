'use client';
import React from 'react';
import {AccordionView,type AccordionProps} from '../../../../shared/accordion-view';
import '../styles.css';
export type {AccordionProps,AccordionItem} from '../../../../shared/accordion-view';
/** 支払い方法ごとに枠内で説明を展開。 */
export default function OutlineAccordion({className='',...props}:AccordionProps){
 return <AccordionView {...props} className={`sop-outline-accordion ${className}`}/>;
}
