import React, {useState} from 'react';
import LetterpressScoreRating from './LetterpressScoreRating';
const initial = {
  "label": "印象の強さ",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <LetterpressScoreRating {...initial} value={value} onValueChange={setValue} />;}
