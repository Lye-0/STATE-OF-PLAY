'use client';
import React from 'react';
import {AccordionView,type AccordionProps} from '../../../../shared/accordion-view';
import '../styles.css';
export type {AccordionProps,AccordionItem} from '../../../../shared/accordion-view';
/** 二本の吊り線の間に作品を展開。 */
export default function SuspensionAccordion({className='',...props}:AccordionProps){
 return <AccordionView {...props} className={`sop-suspension-accordion ${className}`}/>;
}
