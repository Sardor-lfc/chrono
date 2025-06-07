"use client";

import { CheckSquare } from "lucide-react";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { SuccessModalProps } from "../types";

const SuccessModal = ({ isOpen, onClose, title, data }: SuccessModalProps) => {
  console.log('SuccessModal rendered with props:', { isOpen, title, data });
  
  if (!data) {
    console.log('SuccessModal: data is null, returning null');
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center flex items-center justify-center gap-2 text-emerald-600">
            <CheckSquare className="h-5 w-5" />
            {title}
          </DialogTitle>
          <DialogDescription className="text-center">
            Entry has been successfully added to your calendar
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="bg-slate-50 rounded-lg p-4 space-y-3">
            {Object.entries(data).filter(([_, value]) => value != null).map(([key, value]) => (
              <div key={key} className="flex justify-between items-center text-sm">
                <span className="font-medium text-slate-600 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <span className="text-slate-900">{String(value)}</span>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SuccessModal; 