import React, {useState} from 'react';
import TextileDyeColor from './TextileDyeColor';
const initial = {
  "label": "織り糸",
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
export default function Example() {const [value,setValue]=useState('#16AC97');return <TextileDyeColor {...initial} value={value} onValueChange={setValue} />;}
