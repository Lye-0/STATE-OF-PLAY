'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 小さな封筒から罫線の入った手紙が起き上がる。 */
const EnvelopeMouthLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function EnvelopeMouthLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-envelope-mouth-link ${className}`}/>;
});
export default EnvelopeMouthLink;
