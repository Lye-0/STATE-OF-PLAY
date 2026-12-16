import React from 'react';
import SweptChapterWorkflow, {type SweptChapterWorkflowProps} from './SweptChapterWorkflow';
const initial: SweptChapterWorkflowProps = {
  "label": "航路 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "航路",
      "description": "乗船する船の名前を記します。",
      "fields": [
        {
          "name": "workspace",
          "label": "船名",
          "placeholder": "例：汐風",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "寄港",
      "description": "途中で寄る港を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "寄港メモ",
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
 return <SweptChapterWorkflow {...initial} />;
}
