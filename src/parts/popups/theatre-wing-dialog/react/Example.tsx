import React,{useState,useId} from 'react';
import TheatreWingDialog from './TheatreWingDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <TheatreWingDialog title="小さな映画館" description="予告編の後に本編が始まります。" kicker="CINEMA" triggerLabel="上映回を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="決定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><svg viewBox="0 0 240 120"><path d="M18 17H222V106H18ZM105 35V86L152 60Z" pathLength="1"/></svg></div><fieldset className="pp-options"><legend>上映回</legend><label><input type="radio" data-popup-radio-group="selection" value="11:30" defaultChecked/><span>11:30</span></label><label><input type="radio" data-popup-radio-group="selection" value="15:30"/><span>15:30</span></label><label><input type="radio" data-popup-radio-group="selection" value="19:30"/><span>19:30</span></label></fieldset>
  </TheatreWingDialog>;
}
