import React,{useState} from 'react';
import SlateDividerSegments,{type SegmentItem} from './SlateDividerSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"文章"},
{value:"choice-2",label:"画像"},
{value:"choice-3",label:"動画"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <SlateDividerSegments items={items} value={value} onValueChange={setValue} aria-label="Slate Divider Segments" name="displayMode"/>;}
