'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 開いた紙の右下が折れて裏面の蛍光色を見せる。 */
const ScoredEdgeLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function ScoredEdgeLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-scored-edge-link ${className}`}/>;
});
export default ScoredEdgeLink;
