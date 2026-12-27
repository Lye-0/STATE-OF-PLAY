'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 細い橙の括弧が行き先を捉え、右上へ矢印を送り出す。 */
const AngleBracketLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function AngleBracketLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-angle-bracket-link ${className}`}/>;
});
export default AngleBracketLink;
