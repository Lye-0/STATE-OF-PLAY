'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 先頭の矢印と縦罫を短いラベルに寄せる。 */
const IconRailLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function IconRailLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-icon-rail-link ${className}`}/>;
});
export default IconRailLink;
