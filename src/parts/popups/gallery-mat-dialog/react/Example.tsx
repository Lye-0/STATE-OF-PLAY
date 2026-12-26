import React,{useState,useId} from 'react';
import GalleryMatDialog from './GalleryMatDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <GalleryMatDialog title="光の余白" description="写真の縁に残す余白を選んでください。" kicker="EXHIBIT" triggerLabel="額装を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="決定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><svg viewBox="0 0 240 120"><path d="M0 100L59 41L113 104L171 30L240 96M0 109H240M78 23a14 14 0 1 1 28 0a14 14 0 1 1 -28 0" pathLength="1"/></svg></div><fieldset className="pp-options"><legend>余白</legend><label><input type="radio" data-popup-radio-group="selection" value="なし" defaultChecked/><span>なし</span></label><label><input type="radio" data-popup-radio-group="selection" value="標準"/><span>標準</span></label><label><input type="radio" data-popup-radio-group="selection" value="広め"/><span>広め</span></label></fieldset>
  </GalleryMatDialog>;
}
