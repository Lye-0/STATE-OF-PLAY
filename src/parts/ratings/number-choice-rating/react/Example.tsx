import React, {useState} from 'react';
import NumberChoiceRating from './NumberChoiceRating';
const initial = {
  "label": "おすすめ度",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <NumberChoiceRating {...initial} value={value} onValueChange={setValue} />;}
