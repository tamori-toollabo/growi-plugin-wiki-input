import React, { useState } from 'react'
import { setValue } from '../store'

interface Props {
  id: string
  label: string
  defaultValue?: string
}

export const WikiTextarea: React.FC<Props> = ({ id, label, defaultValue = '' }) => {
  const [value, setVal] = useState(defaultValue)
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setVal(e.target.value)
    setValue(id, e.target.value)
  }
  return (
    <div className="wiki-input-group">
      <label htmlFor={`wiki-textarea-${id}`}>{label}</label>
      <textarea
        id={`wiki-textarea-${id}`}
        value={value}
        onChange={handleChange}
        className="form-control"
        rows={4}
      />
    </div>
  )
}
