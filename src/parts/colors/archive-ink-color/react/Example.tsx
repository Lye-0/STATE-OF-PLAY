import React, {useState} from 'react';
import ArchiveInkColor from './ArchiveInkColor';
const initial = {
  "label": "保存インク",
  "defaultValue": "#B24234",
  "palette": [
    "#B24234",
    "#E6AB6D",
    "#FFF1D3",
    "#A4AF82",
    "#497772",
    "#473435"
  ]
};
export default function Example() {const [value,setValue]=useState('#B24234');return <ArchiveInkColor {...initial} value={value} onValueChange={setValue} />;}
