import React from 'react';
import OutlineRoomWorkflow, {type OutlineRoomWorkflowProps} from './OutlineRoomWorkflow';
const initial: OutlineRoomWorkflowProps = {
  "label": "空間 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "空間",
      "description": "間取り図に表示する部屋の名前です。",
      "fields": [
        {
          "name": "workspace",
          "label": "部屋名",
          "placeholder": "例：アトリエ",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "家具",
      "description": "配置する家具を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "家具メモ",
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
 return <OutlineRoomWorkflow {...initial} />;
}
