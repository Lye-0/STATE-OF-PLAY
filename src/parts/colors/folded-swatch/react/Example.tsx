import React, {useState} from 'react';
import FoldedSwatch from './FoldedSwatch';
const initial = {
  "label": "折り紙",
  "defaultValue": "#F571CB",
  "palette": [
    "#F571CB",
    "#F18B89",
    "#FFBD6B",
    "#FBF2DF",
    "#53295B",
    "#9948EB"
  ]
};
export default function Example() {const [value,setValue]=useState('#F571CB');return <FoldedSwatch {...initial} value={value} onValueChange={setValue} />;}
