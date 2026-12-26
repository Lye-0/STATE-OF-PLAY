import React,{useState} from 'react';
import ToolbarSegments,{type SegmentItem} from './ToolbarSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"文字"},
{value:"choice-2",label:"画像"},
{value:"choice-3",label:"図形"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <ToolbarSegments items={items} value={value} onValueChange={setValue} aria-label="Toolbar Segments" name="displayMode"/>;}
