import React, {useState} from 'react';
import LedgerMarkRating from './LedgerMarkRating';
const initial = {
  "label": "書評",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <LedgerMarkRating {...initial} value={value} onValueChange={setValue} />;}
