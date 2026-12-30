import React, {useState} from 'react';
import OpenPaletteColor from './OpenPaletteColor';
const initial = {
  "label": "パッケージ配色",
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
export default function Example() {const [value,setValue]=useState('#92DBBA');return <OpenPaletteColor {...initial} value={value} onValueChange={setValue} />;}
