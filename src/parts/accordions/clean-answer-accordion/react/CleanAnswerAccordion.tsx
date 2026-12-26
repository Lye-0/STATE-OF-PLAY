'use client';
import React from 'react';
import {AccordionView,type AccordionProps} from '../../../../shared/accordion-view';
import '../styles.css';
export type {AccordionProps,AccordionItem} from '../../../../shared/accordion-view';
/** 予約の疑問を項目ごとに解決。 */
export default function CleanAnswerAccordion({className='',...props}:AccordionProps){
 return <AccordionView {...props} className={`sop-clean-answer-accordion ${className}`}/>;
}
