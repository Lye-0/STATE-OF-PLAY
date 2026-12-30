import React, {useState} from 'react';
import OpticalColorDesk from './OpticalColorDesk';
const initial = {
  "label": "光学調整",
  "defaultValue": "#342776",
  "palette": [
    "#342776",
    "#171736",
    "#FF8350",
    "#FB3C37",
    "#B93155",
    "#6A357F"
  ]
};
export default function Example() {const [value,setValue]=useState('#342776');return <OpticalColorDesk {...initial} value={value} onValueChange={setValue} />;}
