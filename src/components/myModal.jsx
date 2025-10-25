// MyDialog.jsx
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';

export default function MyDialog({ isOpen, onClose, children }) {
  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <DialogBackdrop className="fixed inset-0 bg-black/30" />

      <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
        <DialogPanel className="max-w-lg space-y-4 bg-white p-12 rounded-2xl relative">
          {children}
        </DialogPanel>
      </div>
    </Dialog>
  );
}
