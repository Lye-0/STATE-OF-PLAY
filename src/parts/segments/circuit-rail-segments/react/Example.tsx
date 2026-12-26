import React,{useState} from 'react';
import CircuitRailSegments,{type SegmentItem} from './CircuitRailSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"受信"},
{value:"choice-2",label:"中継"},
{value:"choice-3",label:"送信"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <CircuitRailSegments items={items} value={value} onValueChange={setValue} aria-label="Circuit Rail Segments" name="displayMode"/>;}
