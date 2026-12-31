import React, {useState} from 'react';
import BlueprintScoreRating from './BlueprintScoreRating';
const initial = {
  "label": "設計精度",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <BlueprintScoreRating {...initial} value={value} onValueChange={setValue} />;}
