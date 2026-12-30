import React, {useState} from 'react';
import PrinterProofColor from './PrinterProofColor';
const initial = {
  "label": "校正刷り",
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
export default function Example() {const [value,setValue]=useState('#FFBD3C');return <PrinterProofColor {...initial} value={value} onValueChange={setValue} />;}
