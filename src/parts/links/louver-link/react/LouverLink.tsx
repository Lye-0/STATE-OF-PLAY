'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** ブラインドが開いて夕景のグラデーションが見える。 */
const LouverLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function LouverLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-louver-link ${className}`}/>;
});
export default LouverLink;
