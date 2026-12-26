import React,{useState} from 'react';
import PaddleSegments,{type SegmentItem} from './PaddleSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"左"},
{value:"choice-2",label:"中央"},
{value:"choice-3",label:"右"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <PaddleSegments items={items} value={value} onValueChange={setValue} aria-label="Paddle Segments" name="displayMode"/>;}
