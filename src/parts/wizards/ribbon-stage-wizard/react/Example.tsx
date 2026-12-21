import React from 'react';
import RibbonStageWizard, {type RibbonStageWizardProps} from './RibbonStageWizard';
const initial: RibbonStageWizardProps = {
  "label": "特集 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "特集",
      "description": "読者に届けたいテーマを決めます。",
      "fields": [
        {
          "name": "workspace",
          "label": "特集名",
          "placeholder": "例：海辺の家",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "編集",
      "description": "取り上げる事例を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "編集メモ",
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
 return <RibbonStageWizard {...initial} />;
}
