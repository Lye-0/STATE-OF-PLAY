'use client';
import React from 'react';
import {AccordionView,type AccordionProps} from '../../../../shared/accordion-view';
import '../styles.css';
export type {AccordionProps,AccordionItem} from '../../../../shared/accordion-view';
/** 注文履歴に収まる簡潔な配送案内。 */
export default function CompactDisclosure({className='',...props}:AccordionProps){
 return <AccordionView {...props} className={`sop-compact-disclosure ${className}`}/>;
}
