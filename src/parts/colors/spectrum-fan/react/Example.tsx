import React, {useState} from 'react';
import SpectrumFan from './SpectrumFan';
const initial = {
  "label": "光の扇",
  "defaultValue": "#FF8350",
  "palette": [
    "#FF8350",
    "#FB3C37",
    "#B93155",
    "#6A357F",
    "#342776",
    "#171736"
  ]
};
export default function Example() {const [value,setValue]=useState('#FF8350');return <SpectrumFan {...initial} value={value} onValueChange={setValue} />;}
