import React, {useState} from 'react';
import ColorPlateTrio from './ColorPlateTrio';
const initial = {
  "label": "三色の分版",
  "defaultValue": "#FF5227",
  "palette": [
    "#FF5227",
    "#FFBD3C",
    "#FFE8AC",
    "#8EAB6C",
    "#327A66",
    "#112722"
  ]
};
export default function Example() {const [value,setValue]=useState('#FF5227');return <ColorPlateTrio {...initial} value={value} onValueChange={setValue} />;}
