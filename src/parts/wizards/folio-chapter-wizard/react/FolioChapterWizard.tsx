'use client';
import React from 'react';
import {WizardView,type WizardProps} from '../../../../shared/signature/wizard-view';
import '../styles.css';
export type { WizardProps as FolioChapterWizardProps };
/** 白と深い赤の組版グリッドで実手順と入力を揃え、章の基準線だけを進み具合へ結び付けるウィザード。 */
export default function FolioChapterWizard(props: WizardProps) {
  return <WizardView {...props} skin="folio-chapter-wizard" />;
}
