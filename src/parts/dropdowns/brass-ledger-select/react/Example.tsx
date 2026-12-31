'use client';
import React,{useState} from 'react';
import BrassLedgerSelect from './BrassLedgerSelect';
const items=[
  {
    "value": "draft",
    "label": "当日",
    "description": "閉館まで",
    "icon": "01",
    "badge": ""
  },
  {
    "value": "review",
    "label": "一週間",
    "description": "短期貸出",
    "icon": "07",
    "badge": ""
  },
  {
    "value": "published",
    "label": "一か月",
    "description": "長期貸出",
    "icon": "30",
    "badge": ""
  }
];
export default function Example(){
 const [value,setValue]=useState(items[0].value);
 return <BrassLedgerSelect label="貸出期間" name="choice" items={items} value={value} onValueChange={setValue}/>;
}
