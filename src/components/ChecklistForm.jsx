import React, { useEffect, useState } from 'react'

/**
 * Form component for creating or editing a checklist
 * Props:
 * - onAdd(title)
 * - editing (object) optional
 * - onUpdate(updatedChecklist)
 */
export default function ChecklistForm({ onAdd, editing, onUpdate }) {
  const [title, setTitle] = useState('')

  useEffect(() => {
    if (editing) {
      setTitle(editing.title || '')
    } else {
      setTitle('')
    }
  }, [editing])

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return alert('El título es obligatorio')
    if (editing) {
      onUpdate({ ...editing, title: trimmed })
    } else {
      onAdd(trimmed)
    }
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} style={{marginBottom:12}}>
      <div className="row">
        <input
          type="text"
          placeholder={editing ? 'Editar título...' : 'Nuevo título de la lista'}
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <button type="submit">{editing ? 'Actualizar' : 'Crear'}</button>
      </div>
    </form>
  )
}
