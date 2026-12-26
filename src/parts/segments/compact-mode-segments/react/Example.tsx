import React,{useState} from 'react';
import CompactModeSegments,{type SegmentItem} from './CompactModeSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"表示"},
{value:"choice-2",label:"編集"},
{value:"choice-3",label:"比較"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <CompactModeSegments items={items} value={value} onValueChange={setValue} aria-label="Compact Mode Segments" name="displayMode"/>;}
