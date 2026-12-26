'use client';
import React from 'react';
import {AccordionView,type AccordionProps} from '../../../../shared/accordion-view';
import '../styles.css';
export type {AccordionProps,AccordionItem} from '../../../../shared/accordion-view';
/** 本の背を軸に紙面が色づく。 */
export default function BookSpineAccordion({className='',...props}:AccordionProps){
 return <AccordionView {...props} className={`sop-book-spine-accordion ${className}`}/>;
}
