import React from 'react';
import HingeRailWorkflow, {type HingeRailWorkflowProps} from './HingeRailWorkflow';
const initial: HingeRailWorkflowProps = {
  "label": "展示 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "展示",
      "description": "入口に掲げるタイトルを決めます。",
      "fields": [
        {
          "name": "workspace",
          "label": "展示名",
          "placeholder": "例：木と暮らす",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "構成",
      "description": "作品の配置を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "構成メモ",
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
 return <HingeRailWorkflow {...initial} />;
}
