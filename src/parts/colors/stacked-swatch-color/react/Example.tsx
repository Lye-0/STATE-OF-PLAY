import React, {useState} from 'react';
import StackedSwatchColor from './StackedSwatchColor';
const initial = {
  "label": "色の重なり",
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
export default function Example() {const [value,setValue]=useState('#D8833B');return <StackedSwatchColor {...initial} value={value} onValueChange={setValue} />;}
