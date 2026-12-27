'use client';
import React,{forwardRef} from 'react';
import {NavigationLinkView,type NavigationLinkProps} from '../../../../shared/navigation-link-view';
import '../styles.css';
export type {NavigationLinkProps} from '../../../../shared/navigation-link-view';
/** 波形の振幅が順に反転し、銅色の再生位置が右に流れる。 */
const CopperWireLink=forwardRef<HTMLAnchorElement,NavigationLinkProps>(function CopperWireLink({className='',...props},ref){
 return <NavigationLinkView {...props} ref={ref} className={`sop-copper-wire-link ${className}`}/>;
});
export default CopperWireLink;
