import React, {useState} from 'react';
import SaturationSlit from './SaturationSlit';
const initial = {
  "label": "彩度の調整",
  "defaultValue": "#16AC97",
  "palette": [
    "#16AC97",
    "#92DBBA",
    "#C9F3DF",
    "#EAEBAF",
    "#F29D61",
    "#123438"
  ]
};
export default function Example() {const [value,setValue]=useState('#16AC97');return <SaturationSlit {...initial} value={value} onValueChange={setValue} />;}
