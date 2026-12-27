'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 矢印から引いた細い線が右へ巻き取られる。 */
const RetractingLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function RetractingLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-retracting-link ${className}`}/>;
});
export default RetractingLink;
