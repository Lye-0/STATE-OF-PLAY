'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 横尺の朱色の指針が終端の目盛りに滑る。 */
const SlideRuleLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function SlideRuleLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-slide-rule-link ${className}`}/>;
});
export default SlideRuleLink;
