import React,{useState} from 'react';
import FloatKeySegments,{type SegmentItem} from './FloatKeySegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"水面"},
{value:"choice-2",label:"中層"},
{value:"choice-3",label:"深層"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <FloatKeySegments items={items} value={value} onValueChange={setValue} aria-label="Float Key Segments" name="displayMode"/>;}
