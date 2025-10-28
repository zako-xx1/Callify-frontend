"use client";

import { useState } from "react";
import { Input, Label, TextArea, Button } from "@/components/ui/";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// bg color #201E23

const RequestForm = ({ creatorName = "Jessika" }) => {
  const [message, setMessage] = useState("");

  return (
    <form className="w-full max-w-3xl mx-auto space-y-6 py-8 ">
      {/* Part 1 */}
      <div className="bg-[#201E23] text-white p-6 rounded-lg border-2 border-primary2">
        <div className="space-y-3">
          <Label htmlFor="occasion" className="text-white text-lg">
            Select an occasion
          </Label>
          <Input
            id="occasion"
            className="bg-[#201E23] border-gray-700 text-white focus:ring-white focus:border-white"
            placeholder="Career Counselling"
          />
        </div>
      </div>

      {/* Part 2 */}
      <div className="bg-[#201E23] text-white p-6 rounded-lg border-2 border-primary2">
        <div className="space-y-4">
          <h3 className="text-xl font-medium">Request Detail</h3>

          <div className="space-y-3">
            <Label htmlFor="instructions" className="text-white text-lg">
              Instructions for {creatorName}
            </Label>
            <div className="space-y-1">
              <TextArea
                id="instructions"
                className="bg-[#201E23] border-gray-700 text-white focus:ring-white focus:border-white min-h-[120px]"
                placeholder={
                  "Could you please  give a little guidance to upgrade my career in a good way so that I can heading towards the best future."
                }
                maxLength={255}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <div className="text-left pt-4 text-sm text-gray-400">
                {message.length}/255 characters
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="age" className="text-white text-lg">
              Age
            </Label>
            <Input
              id="age"
              type="number"
              className="bg-[#201E23] border-gray-700 text-white focus:ring-white focus:border-white"
              placeholder="Enter age"
            />
          </div>
        </div>
      </div>

      {/* Part 3 */}
      <div className="bg-[#201E23] text-white p-6 rounded-lg border-2 border-primary2">
        <div className="space-y-4">
          <div className="space-y-3">
            <h3 className="text-xl font-medium">Who is the video from?</h3>
            <Input
              id="name"
              className="bg-[#201E23] border-gray-700 text-white focus:ring-white focus:border-white"
              placeholder="Name"
            />
          </div>

          {/* <div className="space-y-3">
            <Label className="text-white text-lg">Pronouns</Label>
            <RadioGroup defaultValue="he-him">
              <div className="flex flex-col space-y-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem
                    value="he-him"
                    id="he-him"
                    className="border-gray-400 text-white"
                  />
                  <Label htmlFor="he-him" className="text-white">
                    He/Him
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem
                    value="she-her"
                    id="she-her"
                    className="border-gray-400 text-white"
                  />
                  <Label htmlFor="she-her" className="text-white">
                    She/Her
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem
                    value="they-them"
                    id="they-them"
                    className="border-gray-400 text-white"
                  />
                  <Label htmlFor="they-them" className="text-white">
                    They/Them
                  </Label>
                </div>
              </div>
            </RadioGroup>
          </div> */}
        </div>
      </div>

      <Button type="submit" className="w-full bg-primary2 text-white">
        Continue to Payment
      </Button>
    </form>
  );
};

export default RequestForm;
