import React from 'react';
import AssemblyWizard, {type AssemblyWizardProps} from './AssemblyWizard';
const initial: AssemblyWizardProps = {
  "label": "製品 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "製品",
      "description": "試作機に識別用の名前をつけます。",
      "fields": [
        {
          "name": "workspace",
          "label": "試作機名",
          "placeholder": "例：Orbit",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "仕様",
      "description": "搭載する機能を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "仕様メモ",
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
 return <AssemblyWizard {...initial} />;
}
