'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 細い梁が文字の下から伸びて先端の矢印を持ち上げる。 */
const CantileverArrowLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function CantileverArrowLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-cantilever-arrow-link ${className}`}/>;
});
export default CantileverArrowLink;
