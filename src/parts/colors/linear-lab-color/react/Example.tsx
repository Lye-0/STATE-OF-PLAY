import React, {useState} from 'react';
import LinearLabColor from './LinearLabColor';
const initial = {
  "label": "線の色",
  "defaultValue": "#C6FE47",
  "palette": [
    "#C6FE47",
    "#7CEBC5",
    "#64A3FF",
    "#AF82F2",
    "#FF628B",
    "#242830"
  ]
};
export default function Example() {const [value,setValue]=useState('#C6FE47');return <LinearLabColor {...initial} value={value} onValueChange={setValue} />;}
