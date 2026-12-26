import React,{useState,useId} from 'react';
import NeutralFormDialog from './NeutralFormDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <NeutralFormDialog title="プロジェクトを編集" description="名前とメモを確認できます。" kicker="PROJECT DETAILS" triggerLabel="入力内容を編集" open={open} onOpenChange={setOpen} confirmLabel="確認する" cancelLabel="戻る">
    <div className="pp-form-grid"><label>プロジェクト名<input name="projectName" autoComplete="off" defaultValue="新しいプロジェクト"/></label><label>メモ<textarea name="projectNote" rows={3} placeholder="共有したい内容を入力"/></label><small>入力はこの画面での確認用です。外部へ送信しません。</small></div>
  </NeutralFormDialog>;
}
