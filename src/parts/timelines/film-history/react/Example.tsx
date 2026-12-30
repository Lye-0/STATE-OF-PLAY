import React, {useState} from 'react';
import FilmHistory, {type FilmHistoryProps} from './FilmHistory';
const initial: FilmHistoryProps = {
  "label": "編集室",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "素材を取込",
      "description": "二台のカメラの時刻を同期しました。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "Reel02・記録"
    },
    {
      "id": "review",
      "title": "粗編集",
      "description": "夜明けのカットを冒頭に移動。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "Reel02"
    },
    {
      "id": "release",
      "title": "色調整",
      "description": "朝と夕方の空の色をシーンごとに補正。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "Reel02・予定"
    }
  ]
};
export default function Example() {return <FilmHistory {...initial} />;}
