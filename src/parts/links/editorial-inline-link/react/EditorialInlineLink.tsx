'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 文章内で下線が文字に触れないようにする。 */
const EditorialInlineLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function EditorialInlineLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-editorial-inline-link ${className}`}/>;
});
export default EditorialInlineLink;
