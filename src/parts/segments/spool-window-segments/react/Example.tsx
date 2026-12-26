import React,{useState} from 'react';
import SpoolWindowSegments,{type SegmentItem} from './SpoolWindowSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"巻戻し"},
{value:"choice-2",label:"再生"},
{value:"choice-3",label:"早送り"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <SpoolWindowSegments items={items} value={value} onValueChange={setValue} aria-label="Spool Window Segments" name="displayMode"/>;}
