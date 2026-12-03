'use client';
import React from 'react';
import {WizardView,type WizardProps} from '../../../../shared/signature/wizard-view';
import '../styles.css';
export type { WizardProps as ControlSequenceWizardProps };
/** 現在の工程区間をそのまま浅い入力面へつなぎ、操作の段と書く面を一つの青緑のチャンネルへ組むウィザード。 */
export default function ControlSequenceWizard(props: WizardProps) {
  return <WizardView {...props} skin="control-sequence-wizard" />;
}
