import React,{useState} from 'react';
import RaisedBridgeSegments,{type SegmentItem} from './RaisedBridgeSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"始点"},
{value:"choice-2",label:"経由"},
{value:"choice-3",label:"終点"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <RaisedBridgeSegments items={items} value={value} onValueChange={setValue} aria-label="Raised Bridge Segments" name="displayMode"/>;}
