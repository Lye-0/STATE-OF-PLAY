'use client';
import React,{useId} from 'react';
import RivetBridgeLink from './RivetBridgeLink';
export default function Example(){
 const target=useId();
 return <div><RivetBridgeLink href={`#${target}`}>構造図を開く</RivetBridgeLink><section id={target} tabIndex={-1} style={{marginTop:120,padding:24,border:'1px solid #727d76'}}><h2>リンク先</h2><p>hrefを実際のページやアンカーに変更して使います。</p></section></div>;
}
