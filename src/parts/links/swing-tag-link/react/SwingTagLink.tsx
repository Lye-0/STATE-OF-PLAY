'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** オレンジの値札が留め穴を軸に小さく振れて戻る。 */
const SwingTagLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function SwingTagLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-swing-tag-link ${className}`}/>;
});
export default SwingTagLink;
