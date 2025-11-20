import { AlertDialog, AlertDialogContent } from "../components/ui/alert-dialog";
import React from "react";
import { IoWarning } from "react-icons/io5";

function ConfirmDelete({value, isDeleting, setIsDeleting, handleConfirmDelete}) {
  return (
    <div>
      <AlertDialog open={isDeleting}>
        <AlertDialogContent>
            <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-full bg-red-200 text-red-700"> <IoWarning className="size-6 stroke-1"/> </div>
                <p className="text-lg font-semibold">{`Delete Cake ${value}`}</p>
            </div>
            <p>{`Are you sure you want to delete this cake ${value}?. This action cannot be undone`}</p>
            <div className="flex justify-end gap-5">
                <button onClick={()=>setIsDeleting(false)} className="px-3 py-2 border border-gray-200 rounded-xl">Cancel</button>
                <button onClick={handleConfirmDelete} className="px-3 py-2 bg-red-500 rounded-xl">Delete</button>
            </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default ConfirmDelete;
