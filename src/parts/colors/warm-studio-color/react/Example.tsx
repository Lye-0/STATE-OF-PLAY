import React, {useState} from 'react';
import WarmStudioColor from './WarmStudioColor';
const initial = {
  "label": "室内照明",
  "defaultValue": "#FFBD3C",
  "palette": [
    "#FFBD3C",
    "#FFE8AC",
    "#8EAB6C",
    "#327A66",
    "#112722",
    "#FF5227"
  ]
};
export default function Example() {const [value,setValue]=useState('#FFBD3C');return <WarmStudioColor {...initial} value={value} onValueChange={setValue} />;}
