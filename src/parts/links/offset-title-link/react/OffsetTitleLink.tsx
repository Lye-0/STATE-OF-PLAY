'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 大きな明朝の下にずらした色版が原版に重なる。 */
const OffsetTitleLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function OffsetTitleLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-offset-title-link ${className}`}/>;
});
export default OffsetTitleLink;
