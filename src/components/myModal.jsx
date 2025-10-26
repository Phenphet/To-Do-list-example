import { Dialog, DialogBackdrop, DialogPanel, Transition } from '@headlessui/react';

export default function MyDialog({ isOpen, onClose, children }) {
  return (
     <Transition show={isOpen}>
      <Dialog as="div" onClose={onClose} className="relative z-50">

        <Transition.Child
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <DialogBackdrop className="fixed inset-0 bg-black/30" />
        </Transition.Child>

        <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
          <Transition.Child
            enter="ease-out duration-200"
            enterFrom="opacity-0 scale-95 translate-y-2"
            enterTo="opacity-100 scale-100 translate-y-0"
            leave="ease-in duration-150"
            leaveFrom="opacity-100 scale-100 translate-y-0"
            leaveTo="opacity-0 scale-95 translate-y-2"
          >
            <DialogPanel className="max-w-lg bg-white/80 backdrop-blur p-8 rounded-2xl shadow-lg relative">
              {children}
            </DialogPanel>
          </Transition.Child>
        </div>

      </Dialog>
    </Transition>
  );
}
