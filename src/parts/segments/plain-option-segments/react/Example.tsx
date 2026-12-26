import React,{useState} from 'react';
import PlainOptionSegments,{type SegmentItem} from './PlainOptionSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"新着"},
{value:"choice-2",label:"人気"},
{value:"choice-3",label:"保存"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <PlainOptionSegments items={items} value={value} onValueChange={setValue} aria-label="Plain Option Segments" name="displayMode"/>;}
