import React,{useState} from 'react';
import WeftSegments,{type SegmentItem} from './WeftSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"縦糸"},
{value:"choice-2",label:"交差"},
{value:"choice-3",label:"横糸"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <WeftSegments items={items} value={value} onValueChange={setValue} aria-label="Weft Segments" name="displayMode"/>;}
