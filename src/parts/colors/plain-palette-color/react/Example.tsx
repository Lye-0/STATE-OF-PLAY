import React, {useState} from 'react';
import PlainPaletteColor from './PlainPaletteColor';
const initial = {
  "label": "ブランドカラー",
  "defaultValue": "#2758FF",
  "palette": [
    "#2758FF",
    "#84BBFF",
    "#BEE7FC",
    "#F9F7EF",
    "#BFC1CF",
    "#1E2138"
  ]
};
export default function Example() {const [value,setValue]=useState('#2758FF');return <PlainPaletteColor {...initial} value={value} onValueChange={setValue} />;}
