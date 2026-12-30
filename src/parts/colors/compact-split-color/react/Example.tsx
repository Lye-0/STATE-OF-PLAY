import React, {useState} from 'react';
import CompactSplitColor from './CompactSplitColor';
const initial = {
  "label": "配色の分割",
  "defaultValue": "#16AC97",
  "palette": [
    "#16AC97",
    "#92DBBA",
    "#C9F3DF",
    "#EAEBAF",
    "#F29D61",
    "#123438"
  ]
};
export default function Example() {const [value,setValue]=useState('#16AC97');return <CompactSplitColor {...initial} value={value} onValueChange={setValue} />;}
