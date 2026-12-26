import React,{useState} from 'react';
import IvoryNotchSegments,{type SegmentItem} from './IvoryNotchSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"低音"},
{value:"choice-2",label:"中音"},
{value:"choice-3",label:"高音"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <IvoryNotchSegments items={items} value={value} onValueChange={setValue} aria-label="Ivory Notch Segments" name="displayMode"/>;}
