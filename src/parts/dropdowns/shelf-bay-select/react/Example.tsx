'use client';
import React,{useState} from 'react';
import ShelfBaySelect from './ShelfBaySelect';
const items=[
  {
    "value": "draft",
    "label": "積読",
    "description": "これから読む",
    "icon": "I",
    "badge": ""
  },
  {
    "value": "review",
    "label": "読書中",
    "description": "続きから",
    "icon": "II",
    "badge": ""
  },
  {
    "value": "published",
    "label": "読了",
    "description": "読み終えた本",
    "icon": "III",
    "badge": ""
  }
];
export default function Example(){
 const [value,setValue]=useState(items[0].value);
 return <ShelfBaySelect label="本棚に移す" name="choice" items={items} value={value} onValueChange={setValue}/>;
}
