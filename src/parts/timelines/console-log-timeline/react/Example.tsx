import React, {useState} from 'react';
import ConsoleLogTimeline, {type ConsoleLogTimelineProps} from './ConsoleLogTimeline';
const initial: ConsoleLogTimelineProps = {
  "label": "デプロイ",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "依存関係を解決",
      "description": "ロックファイルから環境を復元しました。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "linux-arm64・記録"
    },
    {
      "id": "review",
      "title": "統合テスト",
      "description": "並列で四つの環境を検証しています。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "linux-arm64"
    },
    {
      "id": "release",
      "title": "本番反映",
      "description": "検証後、少数のサーバーから順次更新。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "linux-arm64・予定"
    }
  ]
};
export default function Example() {return <ConsoleLogTimeline {...initial} />;}
