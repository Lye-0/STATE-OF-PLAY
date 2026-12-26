import React,{useState,useId} from 'react';
import NightTaskDialog from './NightTaskDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <NightTaskDialog title="次のリマインダー" description="明日の朝に受け取る時刻を選びます。" kicker="REMINDER" triggerLabel="通知を設定" open={open} onOpenChange={setOpen} confirmLabel="決定" cancelLabel="戻る">
    <fieldset className="pp-options"><legend>通知時刻</legend><label><input type="radio" data-popup-radio-group="selection" value="07:00" defaultChecked/><span>07:00</span></label><label><input type="radio" data-popup-radio-group="selection" value="08:00"/><span>08:00</span></label><label><input type="radio" data-popup-radio-group="selection" value="09:00"/><span>09:00</span></label></fieldset>
  </NightTaskDialog>;
}
