import React from 'react';
import SillWorkflow, {type SillWorkflowProps} from './SillWorkflow';
const initial: SillWorkflowProps = {
  "label": "窓辺 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "窓辺",
      "description": "光を取り込む場所を指定します。",
      "fields": [
        {
          "name": "workspace",
          "label": "場所名",
          "placeholder": "例：東の窓",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "採光",
      "description": "光の入る時間帯を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "採光メモ",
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
 return <SillWorkflow {...initial} />;
}
