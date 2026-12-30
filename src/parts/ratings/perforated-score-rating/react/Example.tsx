import React, {useState} from 'react';
import PerforatedScoreRating from './PerforatedScoreRating';
const initial = {
  "label": "入場体験",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <PerforatedScoreRating {...initial} value={value} onValueChange={setValue} />;}
