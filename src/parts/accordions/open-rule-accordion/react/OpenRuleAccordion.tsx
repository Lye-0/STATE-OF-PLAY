'use client';
import React from 'react';
import {AccordionView,type AccordionProps} from '../../../../shared/accordion-view';
import '../styles.css';
export type {AccordionProps,AccordionItem} from '../../../../shared/accordion-view';
/** キーと動作を上下の行で示す。 */
export default function OpenRuleAccordion({className='',...props}:AccordionProps){
 return <AccordionView {...props} className={`sop-open-rule-accordion ${className}`}/>;
}
