'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 道標の太い矢印だけが右に向き、端から白い道が伸びる。 */
const WayfindingLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function WayfindingLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-wayfinding-link ${className}`}/>;
});
export default WayfindingLink;
