import React, {useState} from 'react';
import CrossbarScoreRating from './CrossbarScoreRating';
const initial = {
  "label": "安定性",
  "defaultValue": 3,
  "max": 5,
  "scrub": true,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <CrossbarScoreRating {...initial} value={value} onValueChange={setValue} />;}
