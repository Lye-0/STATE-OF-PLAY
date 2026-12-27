'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 行き先と矢印の間を自然に広げる。 */
const DestinationLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function DestinationLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-destination-link ${className}`}/>;
});
export default DestinationLink;
