import React, {useState} from 'react';
import PigmentPipes from './PigmentPipes';
const initial = {
  "label": "発光色",
  "defaultValue": "#7CEBC5",
  "palette": [
    "#7CEBC5",
    "#64A3FF",
    "#AF82F2",
    "#FF628B",
    "#242830",
    "#C6FE47"
  ]
};
export default function Example() {const [value,setValue]=useState('#7CEBC5');return <PigmentPipes {...initial} value={value} onValueChange={setValue} />;}
