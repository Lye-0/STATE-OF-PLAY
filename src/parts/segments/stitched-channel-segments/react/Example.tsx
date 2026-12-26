import React,{useState} from 'react';
import StitchedChannelSegments,{type SegmentItem} from './StitchedChannelSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"細糸"},
{value:"choice-2",label:"並糸"},
{value:"choice-3",label:"太糸"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <StitchedChannelSegments items={items} value={value} onValueChange={setValue} aria-label="Stitched Channel Segments" name="displayMode"/>;}
