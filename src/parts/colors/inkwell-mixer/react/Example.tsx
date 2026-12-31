import React, {useState} from 'react';
import InkwellMixer from './InkwellMixer';
const initial = {
  "label": "インクの濃さ",
  "defaultValue": "#D8833B",
  "palette": [
    "#D8833B",
    "#944722",
    "#54442C",
    "#171713",
    "#F6D547",
    "#F2B43B"
  ]
};
export default function Example() {const [value,setValue]=useState('#D8833B');return <InkwellMixer {...initial} value={value} onValueChange={setValue} />;}
