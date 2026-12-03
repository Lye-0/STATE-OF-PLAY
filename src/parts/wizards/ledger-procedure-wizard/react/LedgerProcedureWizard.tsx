'use client';
import React from 'react';
import {WizardView,type WizardProps} from '../../../../shared/signature/wizard-view';
import '../styles.css';
export type { WizardProps as LedgerProcedureWizardProps };
/** 冷たい白の入力列と朱色の測定目次を横に分け、自然な行高に沿って実工程を照合するウィザード。 */
export default function LedgerProcedureWizard(props: WizardProps) {
  return <WizardView {...props} skin="ledger-procedure-wizard" />;
}
