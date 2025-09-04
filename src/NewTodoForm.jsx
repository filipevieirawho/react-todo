import { useState } from "react"

export function NewTodoForm({ onSubmit }) {
  const [newItem, setNewItem] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    if (newItem === "") return

    onSubmit(newItem)
    setNewItem("")
  }

  return (
    <>
    <form onSubmit={handleSubmit} className="new-item-form">
      <div className="form-column">
        <div className="form-row">
            <input
            placeholder="O que tem pra hoje?"
            value={newItem}
            onChange={e => setNewItem(e.target.value)}
            type="text"
            id="item"
            />
        
            <button className="btn"><ion-icon size="small" name="checkmark-done-outline"></ion-icon></button>
        </div>
      </div>
    </form>
    </>
  )
}