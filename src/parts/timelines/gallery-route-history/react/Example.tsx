import React, {useState} from 'react';
import GalleryRouteHistory, {type GalleryRouteHistoryProps} from './GalleryRouteHistory';
const initial: GalleryRouteHistoryProps = {
  "label": "企画展示",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "序室",
      "description": "作家の手帳と制作当時の映像を紹介。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "展示室B・記録"
    },
    {
      "id": "review",
      "title": "光の部屋",
      "description": "薄い膜を通した自然光のインスタレーション。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "展示室B"
    },
    {
      "id": "release",
      "title": "中庭",
      "description": "外光の下で屋外彫刻を鑑賞できます。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "展示室B・予定"
    }
  ]
};
export default function Example() {return <GalleryRouteHistory {...initial} />;}
