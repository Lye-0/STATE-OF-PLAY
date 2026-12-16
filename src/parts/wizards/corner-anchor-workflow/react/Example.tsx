import React from 'react';
import CornerAnchorWorkflow, {type CornerAnchorWorkflowProps} from './CornerAnchorWorkflow';
const initial: CornerAnchorWorkflowProps = {
  "label": "会場 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "会場",
      "description": "案内状に記載する正式名称です。",
      "fields": [
        {
          "name": "workspace",
          "label": "会場名",
          "placeholder": "例：西館ホール",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "案内",
      "description": "入口までの道順を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "案内メモ",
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
 return <CornerAnchorWorkflow {...initial} />;
}
