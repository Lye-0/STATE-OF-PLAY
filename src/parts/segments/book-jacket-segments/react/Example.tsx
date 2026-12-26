import React,{useState} from 'react';
import BookJacketSegments,{type SegmentItem} from './BookJacketSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"表紙"},
{value:"choice-2",label:"本文"},
{value:"choice-3",label:"索引"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <BookJacketSegments items={items} value={value} onValueChange={setValue} aria-label="Book Jacket Segments" name="displayMode"/>;}
