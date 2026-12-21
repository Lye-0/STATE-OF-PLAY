import React from 'react';
import FabricationWorkflow, {type FabricationWorkflowProps} from './FabricationWorkflow';
const initial: FabricationWorkflowProps = {
  "label": "工法 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "工法",
      "description": "作業の順序に沿って工程を登録します。",
      "fields": [
        {
          "name": "workspace",
          "label": "工程名",
          "placeholder": "例：切削",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "材料",
      "description": "必要な資材を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "材料メモ",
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
 return <FabricationWorkflow {...initial} />;
}
