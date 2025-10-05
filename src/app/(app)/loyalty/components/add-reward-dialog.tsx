
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { type analyticsData } from "@/lib/data";

type Reward = typeof analyticsData.loyaltyProgram.rewards[0];

interface AddRewardDialogProps {
    reward?: Reward,
}


export function AddRewardDialog({ reward }: AddRewardDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const rewardName = formData.get("rewardName");
    const points = formData.get("points");
    const cost = formData.get("cost");

    toast({
      title: reward ? "Reward Updated" : "Reward Added",
      description: `${rewardName} is now available for ${points} points.`,
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {reward ? (
             <Button variant="outline" size="sm">Edit</Button>
        ) : (
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Reward
            </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{reward ? "Edit Reward" : "Add New Reward"}</DialogTitle>
            <DialogDescription>
              {reward ? "Update the details for this reward." : "Fill in the details to add a new loyalty reward."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="rewardName" className="text-right">
                Name
              </Label>
              <Input id="rewardName" name="rewardName" defaultValue={reward?.name} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="points" className="text-right">
                Points
              </Label>
              <Input id="points" name="points" type="number" defaultValue={reward?.points} className="col-span-3" />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="cost" className="text-right">
                Cost
              </Label>
              <Input id="cost" name="cost" type="number" defaultValue={reward?.cost} className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
            </Button>
            <Button type="submit">{reward ? "Save Changes" : "Add Reward"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
