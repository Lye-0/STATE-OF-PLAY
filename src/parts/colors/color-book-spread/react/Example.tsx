import React, {useState} from 'react';
import ColorBookSpread from './ColorBookSpread';
const initial = {
  "label": "見開きの配色",
  "defaultValue": "#F2B43B",
  "palette": [
    "#F2B43B",
    "#D8833B",
    "#944722",
    "#54442C",
    "#171713",
    "#F6D547"
  ]
};
export default function Example() {const [value,setValue]=useState('#F2B43B');return <ColorBookSpread {...initial} value={value} onValueChange={setValue} />;}
