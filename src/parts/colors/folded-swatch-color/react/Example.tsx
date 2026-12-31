import React, {useState} from 'react';
import FoldedSwatchColor from './FoldedSwatchColor';
const initial = {
  "label": "折り返しの色",
  "defaultValue": "#9948EB",
  "palette": [
    "#9948EB",
    "#F571CB",
    "#F18B89",
    "#FFBD6B",
    "#FBF2DF",
    "#53295B"
  ]
};
export default function Example() {const [value,setValue]=useState('#9948EB');return <FoldedSwatchColor {...initial} value={value} onValueChange={setValue} />;}
