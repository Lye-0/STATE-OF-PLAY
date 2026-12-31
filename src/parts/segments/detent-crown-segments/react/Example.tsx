import React,{useState} from 'react';
import DetentCrownSegments,{type SegmentItem} from './DetentCrownSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"弱"},
{value:"choice-2",label:"中"},
{value:"choice-3",label:"強"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <DetentCrownSegments items={items} value={value} onValueChange={setValue} aria-label="Detent Crown Segments" name="displayMode"/>;}
