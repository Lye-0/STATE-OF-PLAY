'use client';
import React from 'react';
import {ContextView,type ContextProps} from '../../../../shared/workbench/context-view';
import '../styles.css';
export type { ContextProps as ChamferToolContextProps };
/** 面取りした二つのキーを上段に据え、移動先は横長のバーで開く。押し込むとキーの厚みが消える。 */
export default function ChamferToolContext(props:ContextProps) {
 return <ContextView {...props} skin="chamfer-tool-context" />;
}
