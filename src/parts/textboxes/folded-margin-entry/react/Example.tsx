'use client';
import React,{useState} from 'react';
import FoldedMarginEntry from './FoldedMarginEntry';
/** Native input value belongs to this component. No API or storage is required. */
export default function Example(){
 const [value,setValue]=useState('');
 return <FoldedMarginEntry label="章のタイトル" placeholder="例：海辺の家" description="目次と扉に表示されます" caption="" name="folded-margin-entry" value={value} onValueChange={setValue} maxLength={120}/>;
}
