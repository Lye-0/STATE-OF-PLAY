import React, {useState} from 'react';
import LetterpressInkColor from './LetterpressInkColor';
const initial = {
  "label": "活字のインク",
  "defaultValue": "#292D3C",
  "palette": [
    "#292D3C",
    "#555461",
    "#84808B",
    "#C9BFBA",
    "#D8CCC7",
    "#FCF9F1"
  ]
};
export default function Example() {const [value,setValue]=useState('#292D3C');return <LetterpressInkColor {...initial} value={value} onValueChange={setValue} />;}
