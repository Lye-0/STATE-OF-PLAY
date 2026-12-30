import React, {useState} from 'react';
import LgcColorsMist from './LgcColorsMist';
const initial = {
  "label": "曇りガラス",
  "defaultValue": "#92DBBA",
  "palette": [
    "#92DBBA",
    "#C9F3DF",
    "#EAEBAF",
    "#F29D61",
    "#123438",
    "#16AC97"
  ]
};
export default function Example() {const [value,setValue]=useState('#92DBBA');return <LgcColorsMist {...initial} value={value} onValueChange={setValue} />;}
