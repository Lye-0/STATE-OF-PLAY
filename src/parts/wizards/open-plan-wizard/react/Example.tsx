import React from 'react';
import OpenPlanWizard, {type OpenPlanWizardProps} from './OpenPlanWizard';
const initial: OpenPlanWizardProps = {
  "label": "計画 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "計画",
      "description": "実現したいことに名前を付けます。",
      "fields": [
        {
          "name": "workspace",
          "label": "計画名",
          "placeholder": "例：屋上庭園",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "方針",
      "description": "大切にしたいことを記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "方針メモ",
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
 return <OpenPlanWizard {...initial} />;
}
