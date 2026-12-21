import React from 'react';
import CeramicStageWizard, {type CeramicStageWizardProps} from './CeramicStageWizard';
const initial: CeramicStageWizardProps = {
  "label": "工房 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "工房",
      "description": "窯印と一緒に記す屋号です。",
      "fields": [
        {
          "name": "workspace",
          "label": "工房名",
          "placeholder": "例：白磁舎",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "素材",
      "description": "使う土と釉薬を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "素材メモ",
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
 return <CeramicStageWizard {...initial} />;
}
