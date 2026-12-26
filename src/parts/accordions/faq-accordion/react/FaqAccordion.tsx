'use client';
import React from 'react';
import {AccordionView,type AccordionProps} from '../../../../shared/accordion-view';
import '../styles.css';
export type {AccordionProps,AccordionItem} from '../../../../shared/accordion-view';
/** 質問と答えの境界を一つの罫線で示す。 */
export default function FaqAccordion({className='',...props}:AccordionProps){
 return <AccordionView {...props} className={`sop-faq-accordion ${className}`}/>;
}
