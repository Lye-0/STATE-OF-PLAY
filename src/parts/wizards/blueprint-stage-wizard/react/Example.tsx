import React from 'react';
import BlueprintStageWizard, {type BlueprintStageWizardProps} from './BlueprintStageWizard';
const initial: BlueprintStageWizardProps = {
  "label": "設計 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "設計",
      "description": "図面の表題欄に載せる名称です。",
      "fields": [
        {
          "name": "workspace",
          "label": "施設名",
          "placeholder": "例：水辺の図書室",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "用途",
      "description": "主な利用者を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "用途メモ",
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
 return <BlueprintStageWizard {...initial} />;
}
