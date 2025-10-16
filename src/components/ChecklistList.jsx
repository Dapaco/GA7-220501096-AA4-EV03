import React from 'react'
import ChecklistItem from './ChecklistItem'

/**
 * ChecklistList - shows multiple checklists and exposes actions
 * Props:
 * - checklists: Array
 * - onEdit(checklist)
 * - onDelete(id)
 * - onUpdate(updatedChecklist)
 */
export default function ChecklistList({ checklists, onEdit, onDelete, onUpdate }) {
  if (!checklists || checklists.length === 0) {
    return <div className="small">No hay listas. Crea la primera lista usando el formulario.</div>
  }

  return (
    <div>
      {checklists.map(cl => (
        <div key={cl.id} className="list">
          <div className="row" style={{justifyContent:'space-between'}}>
            <strong>{cl.title}</strong>
            <div>
              <button onClick={() => onEdit(cl)}>Editar</button>
              <button onClick={() => {
                if (confirm('Eliminar lista?')) onDelete(cl.id)
              }} style={{marginLeft:8}}>Eliminar</button>
            </div>
          </div>
          <ChecklistItem checklist={cl} onUpdate={onUpdate} />
        </div>
      ))}
    </div>
  )
}
