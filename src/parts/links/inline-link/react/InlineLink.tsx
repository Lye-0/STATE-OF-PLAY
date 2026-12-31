'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 本文から青と下線の二つで区別する。 */
const InlineLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function InlineLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-inline-link ${className}`}/>;
});
export default InlineLink;
