import React,{useState} from 'react';
import SplitFlapSegments,{type SegmentItem} from './SplitFlapSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"到着"},
{value:"choice-2",label:"出発"},
{value:"choice-3",label:"運休"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <SplitFlapSegments items={items} value={value} onValueChange={setValue} aria-label="Split Flap Segments" name="displayMode"/>;}
