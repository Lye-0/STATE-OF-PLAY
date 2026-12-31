import React, {useState} from 'react';
import PigmentCabinet from './PigmentCabinet';
const initial = {
  "label": "画材の棚",
  "defaultValue": "#944722",
  "palette": [
    "#944722",
    "#54442C",
    "#171713",
    "#F6D547",
    "#F2B43B",
    "#D8833B"
  ]
};
export default function Example() {const [value,setValue]=useState('#944722');return <PigmentCabinet {...initial} value={value} onValueChange={setValue} />;}
