'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 留め紐から吊るした半券を起こすとバーコードが広がる。 */
const CordedPassLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function CordedPassLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-corded-pass-link ${className}`}/>;
});
export default CordedPassLink;
