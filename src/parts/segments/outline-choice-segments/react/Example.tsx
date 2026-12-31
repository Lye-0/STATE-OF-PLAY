import React,{useState} from 'react';
import OutlineChoiceSegments,{type SegmentItem} from './OutlineChoiceSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"自分"},
{value:"choice-2",label:"チーム"},
{value:"choice-3",label:"全員"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <OutlineChoiceSegments items={items} value={value} onValueChange={setValue} aria-label="Outline Choice Segments" name="displayMode"/>;}
