import React,{useState} from 'react';
import CountedSegments,{type SegmentItem} from './CountedSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"未読"},
{value:"choice-2",label:"既読"},
{value:"choice-3",label:"保存"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <CountedSegments items={items} value={value} onValueChange={setValue} aria-label="Counted Segments" name="displayMode"/>;}
