import React, {useState} from 'react';
import StonePigmentColor from './StonePigmentColor';
const initial = {
  "label": "石の色",
  "defaultValue": "#555461",
  "palette": [
    "#555461",
    "#84808B",
    "#C9BFBA",
    "#D8CCC7",
    "#FCF9F1",
    "#292D3C"
  ]
};
export default function Example() {const [value,setValue]=useState('#555461');return <StonePigmentColor {...initial} value={value} onValueChange={setValue} />;}
