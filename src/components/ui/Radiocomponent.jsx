import { RadioGroup, Radio } from "@heroui/react";

export default function Radiocomponent({ value, onChange }) {
  return (
    <div className="leading-6">
      <span className="font-sm"></span>
      <RadioGroup className="p-3" label="" value={value} onChange={e => onChange(e.target.value)}>
        <div className="flex justify-between text-[12px]">
          <span className="flex items-center gap-2">
            <span className="text-black">Data Experts</span>
            <span className="text-gray-400">(20)</span>
          </span>
          <Radio className="size-2" value="Data Experts" />
        </div>
        <div className="flex justify-between text-[12px]">
          <span className="flex items-center gap-2">
            <span className="text-black">Motivation</span>
            <span className="text-gray-400">(64)</span>
          </span>
          <Radio className="size-2" value="Motivation" />
        </div>
        <div className="flex justify-between text-[12px]">
          <span className="flex items-center gap-2">
            <span className="text-black">Actors</span>
            <span className="text-gray-400">(60)</span>
          </span>
          <Radio className="size-2" value="Actors" />
        </div>
        <div className="flex justify-between text-[12px]">
          <span className="flex items-center gap-2">
            <span className="text-black">Creators</span>
            <span className="text-gray-400">(60)</span>
          </span>
          <Radio className="size-2" value="Creators" />
        </div>
        <div className="flex justify-between text-[12px]">
          <span className="flex items-center gap-2">
            <span className="text-black">Professionals</span>
            <span className="text-gray-400">(59)</span>
          </span>
          <Radio className="size-2" value="Professionals" />
        </div>
        <div className="flex justify-between text-[12px]">
          <span className="flex items-center gap-2">
            <span className="text-black">Influencers</span>
            <span className="text-gray-400">(52)</span>
          </span>
          <Radio className="size-2" value="Influencers" />
        </div>
        <div className="flex justify-between text-[12px]">
          <span className="flex items-center gap-2">
            <span className="text-black">Sport Analysis</span>
            <span className="text-gray-400">(41)</span>
          </span>
          <Radio className="size-2" value="Sport Analysis" />
        </div>
        <div className="flex justify-between text-[12px]">
          <span className="flex items-center gap-2">
            <span className="text-black">Content & Branding</span>
            <span className="text-gray-400">(42)</span>
          </span>
          <Radio className="size-2" value="Content & Branding" />
        </div>
      </RadioGroup>
    </div>
  );
}
