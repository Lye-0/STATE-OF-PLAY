import React from 'react';
import LedgerProcedureWizard, {type LedgerProcedureWizardProps} from './LedgerProcedureWizard';
const initial: LedgerProcedureWizardProps = {
  "label": "取引 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "取引",
      "description": "帳簿に記す相手先の名称です。",
      "fields": [
        {
          "name": "workspace",
          "label": "取引先",
          "placeholder": "例：北野商会",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "摘要",
      "description": "取引の内訳を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "摘要メモ",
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
 return <LedgerProcedureWizard {...initial} />;
}
