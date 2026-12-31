import React,{useState} from 'react';
import CoinSeatSegments,{type SegmentItem} from './CoinSeatSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"銅"},
{value:"choice-2",label:"銀"},
{value:"choice-3",label:"金"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <CoinSeatSegments items={items} value={value} onValueChange={setValue} aria-label="Coin Seat Segments" name="displayMode"/>;}
