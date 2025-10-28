import { Check } from "lucide-react";

import { Button } from "@/components/ui/";
import { CTABtn } from "@/components";

export default function PricingCard({ plan, time, price, features, btnText }) {
  return (
    <section
      className={`w-full max-w-sm mx-auto transition-all ${
        plan == "Growth" ? "bg-primary1 text-white" : "bg-white"
      } rounded-lg p-8`}
    >
      <div className="flex justify-center items-start flex-col">
        <div className="space-y-1">
          <h1>{plan == "Growth" && "(Most Popular)"}</h1>
          <h1 className="text-2xl">{plan} Plan</h1>
          <p>{time}-Minute Call</p>
        </div>
        <div className="space-y-6 mt-3">
          <div className="">
            <span className="text-5xl font-bold">${price}</span>
          </div>

          <div className="space-y-2">
            <ul className="space-y-2">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <Check
                    className={`h-4 w-4 ${
                      plan == "Growth" ? "text-white" : "text-primary1"
                    }`}
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-4">
          <CTABtn text={btnText} bgColor={plan == "Growth" && "white"} />
        </div>
      </div>
    </section>
  );
}
