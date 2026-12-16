import React from 'react';
import FolioChapterWizard, {type FolioChapterWizardProps} from './FolioChapterWizard';
const initial: FolioChapterWizardProps = {
  "label": "章扉 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "章扉",
      "description": "目次に並ぶ章のタイトルです。",
      "fields": [
        {
          "name": "workspace",
          "label": "章の題",
          "placeholder": "例：夜明け",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "梗概",
      "description": "この章のあらすじを記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "梗概メモ",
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
 return <FolioChapterWizard {...initial} />;
}
