import React, {useState} from 'react';
import CeramicMixingColor from './CeramicMixingColor';
const initial = {
  "label": "釉薬の調合",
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
export default function Example() {const [value,setValue]=useState('#92DBBA');return <CeramicMixingColor {...initial} value={value} onValueChange={setValue} />;}
