import React,{useState} from 'react';
import LeverStopSegments,{type SegmentItem} from './LeverStopSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"停止"},
{value:"choice-2",label:"再生"},
{value:"choice-3",label:"録音"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <LeverStopSegments items={items} value={value} onValueChange={setValue} aria-label="Lever Stop Segments" name="displayMode"/>;}
