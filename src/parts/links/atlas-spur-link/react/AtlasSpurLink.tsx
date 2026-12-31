'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 地図上の二点を折れ線でつなぐと目的地のピンが点灯する。 */
const AtlasSpurLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function AtlasSpurLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-atlas-spur-link ${className}`}/>;
});
export default AtlasSpurLink;
