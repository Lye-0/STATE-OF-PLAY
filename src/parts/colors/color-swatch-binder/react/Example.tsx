import React, {useState} from 'react';
import ColorSwatchBinder from './ColorSwatchBinder';
const initial = {
  "label": "色見本帳",
  "defaultValue": "#A4AF82",
  "palette": [
    "#A4AF82",
    "#497772",
    "#473435",
    "#B24234",
    "#E6AB6D",
    "#FFF1D3"
  ]
};
export default function Example() {const [value,setValue]=useState('#A4AF82');return <ColorSwatchBinder {...initial} value={value} onValueChange={setValue} />;}
