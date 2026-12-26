import React,{useState,useId} from 'react';
import SteppedCornerDialog from './SteppedCornerDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <SteppedCornerDialog title="屋上庭園へ" description="北側の階段を利用する経路です。" kicker="ROUTE" triggerLabel="経路を確認" open={open} onOpenChange={setOpen} confirmLabel="閉じる" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><svg viewBox="0 0 240 120"><path d="M10 100H52V80H94V60H136V40H178V20H222M10 87L174 7M52 67V80M136 26V40" pathLength="1"/></svg></div><div className="pp-callout"><b>経由地点</b><p>1F入口 · 3F回廊 · 5F屋上</p></div>
  </SteppedCornerDialog>;
}
