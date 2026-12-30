import React, {useState} from 'react';
import PrismLaboratory from './PrismLaboratory';
const initial = {
  "label": "光の屈折",
  "defaultValue": "#F18B89",
  "palette": [
    "#F18B89",
    "#FFBD6B",
    "#FBF2DF",
    "#53295B",
    "#9948EB",
    "#F571CB"
  ]
};
export default function Example() {const [value,setValue]=useState('#F18B89');return <PrismLaboratory {...initial} value={value} onValueChange={setValue} />;}
