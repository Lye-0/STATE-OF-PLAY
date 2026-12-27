'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 短い経路を濃い藤色と明るい文字で見せる。 */
const CompactRouteLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function CompactRouteLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-compact-route-link ${className}`}/>;
});
export default CompactRouteLink;
