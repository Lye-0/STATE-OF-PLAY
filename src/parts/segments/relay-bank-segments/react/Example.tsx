import React,{useState} from 'react';
import RelayBankSegments,{type SegmentItem} from './RelayBankSegments';
// Stable values, not positional indices. Add/remove items here; layout is not fixed to 3.
const items:readonly SegmentItem[]=[
{value:"choice-1",label:"入力"},
{value:"choice-2",label:"出力"},
{value:"choice-3",label:"監視"}
];
export default function Example(){const[value,setValue]=useState('choice-2');return <RelayBankSegments items={items} value={value} onValueChange={setValue} aria-label="Relay Bank Segments" name="displayMode"/>;}
