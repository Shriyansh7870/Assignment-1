import { useState } from 'react'
import {
  AvatarUpload, Button, Card, CardSubtitle, CardTitle, FormField, Input,
} from '../../../components/ui/index.js'
import { STEPS } from '../../../constants/authSteps.js'
import { MOCK_AUTH } from '../../../constants/mockAuth.js'
import { isValidUsername, sanitizeUsername } from '../../../utils/validators.js'

const IMAGE_TYPES = /^image\/(png|jpe?g|webp|gif)$/

/** 3f — PRO-001 profile completion. Form values live in the flow data so they survive the crop step. */
export default function ProfileStep({ data, update, go, onFinish }) {
  const form = data.profile
  const [error, setError] = useState('')

  const set = (key) => (e) => {
    const value = key === 'username' ? sanitizeUsername(e.target.value) : e.target.value
    update({ profile: { ...form, [key]: value } })
    if (key === 'username') setError('')
  }

  const handlePhoto = (file) => {
    if (!IMAGE_TYPES.test(file.type)) {
      window.alert('Please choose a PNG or JPG image.')
      return
    }
    update({ cropSrc: URL.createObjectURL(file) })
    go(STEPS.CROP)
  }

  const valid =
    form.firstName.trim() && form.lastName.trim() && isValidUsername(form.username)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (MOCK_AUTH.takenUsernames.includes(form.username)) {
      return setError('This username is already taken.')
    }
    onFinish()
  }

  return (
    <Card center>
      <CardTitle large>Complete your profile</CardTitle>
      <CardSubtitle>This is how fans will see you.</CardSubtitle>
      <AvatarUpload src={data.avatarUrl} onSelect={handlePhoto} />

      <form noValidate onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-2.5">
          <FormField label="First Name" htmlFor="fn">
            <Input
              id="fn"
              autoFocus
              autoComplete="given-name"
              placeholder="First name"
              value={form.firstName}
              onChange={set('firstName')}
            />
          </FormField>
          <FormField label="Last Name" htmlFor="ln">
            <Input
              id="ln"
              autoComplete="family-name"
              placeholder="Last name"
              value={form.lastName}
              onChange={set('lastName')}
            />
          </FormField>
        </div>
        <FormField
          label="Username"
          htmlFor="un"
          error={error}
          hint={<>creators.app/{form.username || 'username'}</>}
          hintClassName="text-center"
        >
          <Input
            id="un"
            autoComplete="username"
            placeholder="Choose a username"
            value={form.username}
            error={!!error}
            onChange={set('username')}
          />
        </FormField>
        <Button type="submit" block disabled={!valid}>
          Continue
        </Button>
      </form>
    </Card>
  )
}
