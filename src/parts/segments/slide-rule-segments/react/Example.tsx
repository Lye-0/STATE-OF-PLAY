import React,{useState} from 'react';
import SlideRuleSegments,{type SegmentItem} from './SlideRuleSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"粗い"},
{value:"choice-2",label:"標準"},
{value:"choice-3",label:"精密"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <SlideRuleSegments items={items} value={value} onValueChange={setValue} aria-label="Slide Rule Segments" name="displayMode"/>;}
