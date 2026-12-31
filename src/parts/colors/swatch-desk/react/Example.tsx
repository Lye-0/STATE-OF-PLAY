import React, {useState} from 'react';
import SwatchDesk from './SwatchDesk';
const initial = {
  "label": "印刷用紙",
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
export default function Example() {const [value,setValue]=useState('#A4AF82');return <SwatchDesk {...initial} value={value} onValueChange={setValue} />;}
