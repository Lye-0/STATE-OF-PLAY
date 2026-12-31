'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 新規タブの印を文字に近づけて関係を明確にする。 */
const ExternalLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function ExternalLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-external-link ${className}`}/>;
});
export default ExternalLink;
