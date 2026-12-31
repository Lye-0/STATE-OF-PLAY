import React, {useState} from 'react';
import SealScoreRating from './SealScoreRating';
const initial = {
  "label": "推薦印",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <SealScoreRating {...initial} value={value} onValueChange={setValue} />;}
