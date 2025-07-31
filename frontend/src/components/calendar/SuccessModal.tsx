import React from 'react';
import { Button } from "@/components/ui/button";
import { X, CheckCircle } from "lucide-react";
import { SuccessModalProps } from "@/types/calendar-types";

const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen, onClose, title, data }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 transform transition-all">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 hover:bg-gray-100"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="mb-6">
          <p className="text-gray-600">{data?.message || 'Operation completed successfully!'}</p>
          {data && (
            <div className="mt-3 text-sm text-gray-500 space-y-2">
              {data.timestamp && (
                <div className="flex items-center gap-2">
                  <span className="font-medium">Saved at:</span>
                  <span>{new Date(data.timestamp).toLocaleString()}</span>
                </div>
              )}
              {data.id && (
                <div className="flex items-center gap-2">
                  <span className="font-medium">ID:</span>
                  <span>{data.id}</span>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <Button onClick={onClose} className="px-6">
            OK
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal; 