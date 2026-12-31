import React,{useState} from 'react';
import ReadingModeSegments,{type SegmentItem} from './ReadingModeSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"余白"},
{value:"choice-2",label:"標準"},
{value:"choice-3",label:"密集"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <ReadingModeSegments items={items} value={value} onValueChange={setValue} aria-label="Reading Mode Segments" name="displayMode"/>;}
