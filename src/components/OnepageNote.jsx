import * as Dialog from "@radix-ui/react-dialog";
import { FileText, X } from "lucide-react";

export default function OnepageNote({ src, title }) {
  if (!src) return null;

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button type="button" className="button button-secondary sn-onepage-trigger">
          <FileText size={15} aria-hidden="true" />
          Onepage Note
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="sn-onepage-overlay" />
        <Dialog.Content className="sn-onepage-dialog">
          <header className="sn-onepage-header">
            <div>
              <Dialog.Title>Onepage Note</Dialog.Title>
              <Dialog.Description>{title}</Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button type="button" className="button button-secondary" aria-label="Close Onepage Note">
                <X size={17} aria-hidden="true" />
              </button>
            </Dialog.Close>
          </header>
          <div className="sn-onepage-body">
            <a href={src} target="_blank" rel="noreferrer" aria-label="Open Onepage Note at full size">
              <img src={src} alt={`${title} one-page revision sheet`} width="1654" height="2339" />
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
