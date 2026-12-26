import React,{useState} from 'react';
import TapeSpliceSegments,{type SegmentItem} from './TapeSpliceSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"映像"},
{value:"choice-2",label:"音声"},
{value:"choice-3",label:"字幕"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <TapeSpliceSegments items={items} value={value} onValueChange={setValue} aria-label="Tape Splice Segments" name="displayMode"/>;}
