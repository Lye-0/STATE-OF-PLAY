'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderCombobox, mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "bookmark-query-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "読書を再開",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "章やページで検索",
  "items": [
    {
      "value": "aurora",
      "label": "序章",
      "description": "旅の支度",
      "badge": "008",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "第一章",
      "description": "海の見える道",
      "badge": "026",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "第二章",
      "description": "灯台の午後",
      "badge": "064",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "あとがき",
      "description": "次の季節へ",
      "badge": "118",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "資料編",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export type BookmarkQueryFinderProps = FoundationProps;
/** 読む資料の二つの切込みへ栞を通す、候補入力。元の右の札を保持し、上下へ出る26pxの栞、紙に実際に抜いた二つの3pxの横スリット、下の割尾を接続する。栞は紙の後ろへ通し、種類の文字と本文は動かさない。 */
export default forwardRef<HTMLDivElement, BookmarkQueryFinderProps>(function BookmarkQueryFinder(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderCombobox} mountContent={mountCombobox}/>;
});
