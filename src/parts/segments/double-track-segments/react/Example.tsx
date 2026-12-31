import React,{useState} from 'react';
import DoubleTrackSegments,{type SegmentItem} from './DoubleTrackSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"A面"},
{value:"choice-2",label:"両面"},
{value:"choice-3",label:"B面"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <DoubleTrackSegments items={items} value={value} onValueChange={setValue} aria-label="Double Track Segments" name="displayMode"/>;}
