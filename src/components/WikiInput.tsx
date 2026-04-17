import React, { useState } from 'react'
import { setValue } from '../store'

interface Props {
  id: string
  label: string
  defaultValue?: string
}

export const WikiInput: React.FC<Props> = ({ id, label, defaultValue = '' }) => {
  const [value, setVal] = useState(defaultValue)
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVal(e.target.value)
    setValue(id, e.target.value)
  }
  return (
    <div className="wiki-input-group">
      <label htmlFor={`wiki-input-${id}`}>{label}</label>
      <input
        id={`wiki-input-${id}`}
        type="text"
        value={value}
        onChange={handleChange}
        className="form-control"
      />
    </div>
  )
}
