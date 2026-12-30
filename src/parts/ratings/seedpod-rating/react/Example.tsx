import React, {useState} from 'react';
import SeedpodRating from './SeedpodRating';
const initial = {
  "label": "成長の度合い",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <SeedpodRating {...initial} value={value} onValueChange={setValue} />;}
