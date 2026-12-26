import React,{useState} from 'react';
import CeramicKeySegments,{type SegmentItem} from './CeramicKeySegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"低温"},
{value:"choice-2",label:"中温"},
{value:"choice-3",label:"高温"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <CeramicKeySegments items={items} value={value} onValueChange={setValue} aria-label="Ceramic Key Segments" name="displayMode"/>;}
