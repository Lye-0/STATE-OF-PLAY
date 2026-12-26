import React,{useState} from 'react';
import BracketSeatSegments,{type SegmentItem} from './BracketSeatSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"手動"},
{value:"choice-2",label:"自動"},
{value:"choice-3",label:"固定"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <BracketSeatSegments items={items} value={value} onValueChange={setValue} aria-label="Bracket Seat Segments" name="displayMode"/>;}
