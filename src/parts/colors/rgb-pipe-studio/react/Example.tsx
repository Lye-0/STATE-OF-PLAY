import React, {useState} from 'react';
import RgbPipeStudio from './RgbPipeStudio';
const initial = {
  "label": "光の三原色",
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
export default function Example() {const [value,setValue]=useState('#FF5227');return <RgbPipeStudio {...initial} value={value} onValueChange={setValue} />;}
