import React, {useState} from 'react';
import InlineColor from './InlineColor';
const initial = {
  "label": "アクセント",
  "defaultValue": "#C6FE47",
  "palette": [
    "#C6FE47",
    "#7CEBC5",
    "#64A3FF",
    "#AF82F2",
    "#FF628B",
    "#242830"
  ]
};
export default function Example() {const [value,setValue]=useState('#C6FE47');return <InlineColor {...initial} value={value} onValueChange={setValue} />;}
