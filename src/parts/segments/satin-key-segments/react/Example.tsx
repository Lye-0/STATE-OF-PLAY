import React,{useState} from 'react';
import SatinKeySegments,{type SegmentItem} from './SatinKeySegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"淡色"},
{value:"choice-2",label:"中間"},
{value:"choice-3",label:"濃色"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <SatinKeySegments items={items} value={value} onValueChange={setValue} aria-label="Satin Key Segments" name="displayMode"/>;}
