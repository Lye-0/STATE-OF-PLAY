'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 切り込みの角度に合わせて二色の紙がずれる。 */
const CutlineLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function CutlineLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-cutline-link ${className}`}/>;
});
export default CutlineLink;
