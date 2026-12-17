import { DashButton, DashModal, ModalTitle, TextButton } from '../../../components/dashboard/index.js'

const COPY = {
  leave: {
    body: "You changed your weekly hours. If you leave now, these changes won't be saved.",
    save: 'Save and leave',
    stay: 'Keep editing',
  },
  switch: {
    body: "You changed your weekly hours. Save them before you switch to Pricing, or they'll be lost.",
    save: 'Save availability',
    stay: 'Stay on Availability',
  },
}

/** C41 (leave page) / C42 (switch tab) — unsaved availability changes. */
export default function UnsavedChangesModal({ kind = 'leave', onDiscard, onSave, onStay }) {
  const c = COPY[kind]
  return (
    <DashModal small role="alertdialog" labelledBy="us-t" dismissable={false} onClose={onStay}>
      <ModalTitle id="us-t">Save changes to availability?</ModalTitle>
      <p className="mt-1.5 mb-4 text-dash-muted">{c.body}</p>
      <div className="grid grid-cols-2 gap-2">
        <DashButton size="lg" onClick={onDiscard}>Discard</DashButton>
        <DashButton size="lg" variant="dark" onClick={onSave}>{c.save}</DashButton>
      </div>
      <TextButton className="mx-auto mt-3 flex" onClick={onStay}>{c.stay}</TextButton>
    </DashModal>
  )
}
