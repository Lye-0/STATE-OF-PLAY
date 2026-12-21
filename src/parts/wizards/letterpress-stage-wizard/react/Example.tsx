import React from 'react';
import LetterpressStageWizard, {type LetterpressStageWizardProps} from './LetterpressStageWizard';
const initial: LetterpressStageWizardProps = {
  "label": "印刷 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "印刷",
      "description": "印刷するものを一つ指定します。",
      "fields": [
        {
          "name": "workspace",
          "label": "印刷物名",
          "placeholder": "例：招待状",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "用紙",
      "description": "紙の色と厚みを記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "用紙メモ",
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
 return <LetterpressStageWizard {...initial} />;
}
