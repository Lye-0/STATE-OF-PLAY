import React, {useState} from 'react';
import OpenBracketRating from './OpenBracketRating';
const initial = {
  "label": "選考スコア",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <OpenBracketRating {...initial} value={value} onValueChange={setValue} />;}
