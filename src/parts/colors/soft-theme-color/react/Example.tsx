import React, {useState} from 'react';
import SoftThemeColor from './SoftThemeColor';
const initial = {
  "label": "テーマカラー",
  "defaultValue": "#F571CB",
  "palette": [
    "#F571CB",
    "#F18B89",
    "#FFBD6B",
    "#FBF2DF",
    "#53295B",
    "#9948EB"
  ]
};
export default function Example() {const [value,setValue]=useState('#F571CB');return <SoftThemeColor {...initial} value={value} onValueChange={setValue} />;}
