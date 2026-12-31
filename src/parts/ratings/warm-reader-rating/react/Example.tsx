import React, {useState} from 'react';
import WarmReaderRating from './WarmReaderRating';
const initial = {
  "label": "読後の満足度",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <WarmReaderRating {...initial} value={value} onValueChange={setValue} />;}
