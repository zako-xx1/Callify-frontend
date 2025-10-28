import {CheckboxGroup, Checkbox} from "@heroui/react";


export default function Checkboxcomponent({value, onChange }) {
  return (
    <CheckboxGroup className="p-3 leading-6 bg-transparent" label="" value={value} onChange={onChange}>
      <div className="flex  justify-between    text-[12px] ">
      $0 - $25  <Checkbox className="size-2 "  value="0-25"    /> 
      </div>
      <div className="flex  justify-between  gap-2 text-[12px]">
       $25 - $50 <Checkbox className="size-2" value="25-50" /> 
      </div>
      <div className="flex  justify-between gap-2 text-[12px]">
      $50 - $75  <Checkbox className="size-2" value="50-75" /> 
      </div>
      <div className="flex  justify-between gap-2 text-[12px]">
       $75 - $100  <Checkbox className="size-2" value="75-100" />
      </div>
      <div className="flex  justify-between gap-2 text-[12px]">
       $100+ <Checkbox className="size-2"  value="100+" /> 
      </div>
    </CheckboxGroup>
  );
}