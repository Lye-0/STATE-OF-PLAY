import React, {useState} from 'react';
import TintContactSheet from './TintContactSheet';
const initial = {
  "label": "濃淡の比較",
  "defaultValue": "#C9BFBA",
  "palette": [
    "#C9BFBA",
    "#D8CCC7",
    "#FCF9F1",
    "#292D3C",
    "#555461",
    "#84808B"
  ]
};
export default function Example() {const [value,setValue]=useState('#C9BFBA');return <TintContactSheet {...initial} value={value} onValueChange={setValue} />;}
