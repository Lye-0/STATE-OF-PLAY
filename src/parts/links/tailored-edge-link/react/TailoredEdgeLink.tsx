'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 点線の縫い目の先を金色の針が滑る。 */
const TailoredEdgeLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function TailoredEdgeLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-tailored-edge-link ${className}`}/>;
});
export default TailoredEdgeLink;
