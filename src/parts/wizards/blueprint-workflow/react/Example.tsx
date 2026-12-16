import React from 'react';
import BlueprintWorkflow, {type BlueprintWorkflowProps} from './BlueprintWorkflow';
const initial: BlueprintWorkflowProps = {
  "label": "図面 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "図面",
      "description": "場所と向きが分かる名前にしましょう。",
      "fields": [
        {
          "name": "workspace",
          "label": "図面名",
          "placeholder": "例：北棟平面図",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "寸法",
      "description": "基準となる寸法を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "寸法メモ",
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
 return <BlueprintWorkflow {...initial} />;
}
