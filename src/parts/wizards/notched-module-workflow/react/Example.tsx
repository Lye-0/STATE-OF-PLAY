import React from 'react';
import NotchedModuleWorkflow, {type NotchedModuleWorkflowProps} from './NotchedModuleWorkflow';
const initial: NotchedModuleWorkflowProps = {
  "label": "部品 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "部品",
      "description": "組み込む部品を指定します。",
      "fields": [
        {
          "name": "workspace",
          "label": "部品名",
          "placeholder": "例：旋回台",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "規格",
      "description": "組み付け条件を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "規格メモ",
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
 return <NotchedModuleWorkflow {...initial} />;
}
