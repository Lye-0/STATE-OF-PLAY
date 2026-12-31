'use client';
import React from 'react';
import {AccordionView,type AccordionProps} from '../../../../shared/accordion-view';
import '../styles.css';
export type {AccordionProps,AccordionItem} from '../../../../shared/accordion-view';
/** 蛇腹の折り目が開いて曲目を見せる。 */
export default function ConcertinaAccordion({className='',...props}:AccordionProps){
 return <AccordionView {...props} className={`sop-concertina-accordion ${className}`}/>;
}
