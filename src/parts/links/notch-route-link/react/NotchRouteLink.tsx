'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 半券のくびれを残して矢印側だけそっと引き出す。 */
const NotchRouteLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function NotchRouteLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-notch-route-link ${className}`}/>;
});
export default NotchRouteLink;
