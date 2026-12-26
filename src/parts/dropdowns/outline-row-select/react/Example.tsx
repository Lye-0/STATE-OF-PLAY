'use client';
import React,{useState} from 'react';
import OutlineRowSelect from './OutlineRowSelect';
const items=[
  {
    "value": "draft",
    "label": "自分だけ",
    "description": "非公開",
    "icon": "L",
    "badge": ""
  },
  {
    "value": "review",
    "label": "チーム",
    "description": "メンバーのみ",
    "icon": "T",
    "badge": ""
  },
  {
    "value": "published",
    "label": "リンクを知る人",
    "description": "閲覧のみ",
    "icon": "W",
    "badge": ""
  }
];
export default function Example(){
 const [value,setValue]=useState(items[0].value);
 return <OutlineRowSelect label="共有範囲" name="choice" items={items} value={value} onValueChange={setValue}/>;
}
