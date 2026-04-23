import { useState } from "react";
import { nanoid } from "nanoid";

import ContactForm from "./components/ContactForm";
import Filter from "./components/Filter";
import ContactList from "./components/ContactList";

export default function App() {
  const [contacts, setContacts] = useState([
    { id: "id-1", name: "Rosie Simpson", number: "459-12-56" },
    { id: "id-2", name: "Hermione Kline", number: "443-89-12" },
  ]);

  const [filter, setFilter] = useState("");

  // ➕ Додати контакт
  const addContact = (name, number) => {
    const normalizedName = name.toLowerCase();

    const exists = contacts.some(
      (contact) => contact.name.toLowerCase() === normalizedName
    );

    if (exists) {
      alert(`${name} is already in contacts`);
      return;
    }

    const newContact = {
      id: nanoid(),
      name,
      number,
    };

    setContacts((prev) => [...prev, newContact]);
  };

  // ❌ Видалити контакт
  const deleteContact = (id) => {
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
  };

  // 🔍 Фільтр
  const handleFilterChange = (e) => {
    setFilter(e.target.value);
  };

  const getFilteredContacts = () => {
    const normalized = filter.toLowerCase();

    return contacts.filter((contact) =>
      contact.name.toLowerCase().includes(normalized)
    );
  };

  return (
    <div>
      <h1>Phonebook</h1>

      <ContactForm onAddContact={addContact} />

      <h2>Contacts</h2>

      <Filter value={filter} onChange={handleFilterChange} />

      <ContactList
        contacts={getFilteredContacts()}
        onDelete={deleteContact}
      />
    </div>
  );
}