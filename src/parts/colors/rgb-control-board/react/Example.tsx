import React, {useState} from 'react';
import RgbControlBoard from './RgbControlBoard';
const initial = {
  "label": "チャンネル調整",
  "defaultValue": "#AF82F2",
  "palette": [
    "#AF82F2",
    "#FF628B",
    "#242830",
    "#C6FE47",
    "#7CEBC5",
    "#64A3FF"
  ]
};
export default function Example() {const [value,setValue]=useState('#AF82F2');return <RgbControlBoard {...initial} value={value} onValueChange={setValue} />;}
