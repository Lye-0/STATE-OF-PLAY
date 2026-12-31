import React,{useState} from 'react';
import RailSwitchSegments,{type SegmentItem} from './RailSwitchSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"低速"},
{value:"choice-2",label:"巡航"},
{value:"choice-3",label:"急行"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <RailSwitchSegments items={items} value={value} onValueChange={setValue} aria-label="Rail Switch Segments" name="displayMode"/>;}
