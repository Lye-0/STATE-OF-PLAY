'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 線の細い矢印を文字とひとまとまりにする。 */
const TextArrowLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function TextArrowLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-text-arrow-link ${className}`}/>;
});
export default TextArrowLink;
