import React, {useState} from 'react';
import PaletteColor from './PaletteColor';
const initial = {
  "label": "プリセット",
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
export default function Example() {const [value,setValue]=useState('#A4AF82');return <PaletteColor {...initial} value={value} onValueChange={setValue} />;}
