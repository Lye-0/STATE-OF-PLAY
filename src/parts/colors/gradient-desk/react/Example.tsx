import React, {useState} from 'react';
import GradientDesk from './GradientDesk';
const initial = {
  "label": "夕景の階調",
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
export default function Example() {const [value,setValue]=useState('#FF8350');return <GradientDesk {...initial} value={value} onValueChange={setValue} />;}
