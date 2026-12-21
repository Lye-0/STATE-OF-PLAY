import React from 'react';
import PathColumnWorkflow, {type PathColumnWorkflowProps} from './PathColumnWorkflow';
const initial: PathColumnWorkflowProps = {
  "label": "経路 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "経路",
      "description": "地図に表示するルートの名前です。",
      "fields": [
        {
          "name": "workspace",
          "label": "経路名",
          "placeholder": "例：旧街道",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "中継",
      "description": "立ち寄る場所を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "中継メモ",
          "placeholder": "任意",
          "type": "textarea"
        }
      ]
    },
    {
      "id": "review",
      "title": "確認",
      "description": "項目名から修正できます。保存・送信はしません。",
      "review": true
    }
  ]
};
export default function Example() {
 return <PathColumnWorkflow {...initial} />;
}
