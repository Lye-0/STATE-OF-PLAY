'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 明るい背景と短い行き先の間に余白を確保する。 */
const ClearDestinationLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function ClearDestinationLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-clear-destination-link ${className}`}/>;
});
export default ClearDestinationLink;
