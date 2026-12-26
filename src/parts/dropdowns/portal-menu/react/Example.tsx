'use client';
import React,{useState} from 'react';
import PortalMenu from './PortalMenu';
const items=[
  {
    "value": "recent",
    "label": "最近開いた場所",
    "description": "前の作業に戻る"
  },
  {
    "value": "name",
    "label": "サイト名",
    "description": "ドメインで探す"
  },
  {
    "value": "created",
    "label": "保存日",
    "description": "新しいリンクから"
  },
  {
    "value": "priority",
    "label": "ピン留め",
    "description": "よく使う場所を優先"
  }
];
export default function Example(){const [value,setValue]=useState('recent');return <PortalMenu label="訪問先の並び順" name="sort" items={items} value={value} onValueChange={setValue}/>;}
