import React, { useState, useEffect } from 'react';
import styles from './SendMessageWizard.module.css';

import { tokenService } from '../../services/TokenService';
import { contactApi } from '../../api/contactApi';

function ContactSelection({ selectedContacts, onToggleContact }) {
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        setIsLoading(true);

        const userId = tokenService.getUserId();
        const response = await contactApi.getContactsWithUserId(
          userId,
          tokenService.bearerToken()
        );
        if (!response) {
          throw new Error('Failed to fetch contacts');
        } else {
          const data = response.data;
          setContacts(data);
          setError(null);
        }
      } catch (err) {
        setError(err.message);
        console.error('Error fetching contacts:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchContacts();
  }, []);

  const filteredContacts = contacts.filter(
    (contact) =>
      contact.phone_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.first_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectAll = () => {
    const allContactIds = contacts.map((contact) => contact.id);
    if (selectedContacts.length === contacts.length) {
      // Deselect all
      allContactIds.forEach((id) => {
        if (selectedContacts.includes(id)) onToggleContact(id);
      });
    } else {
      // Select all
      allContactIds.forEach((id) => {
        if (!selectedContacts.includes(id)) onToggleContact(id);
      });
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Loading contacts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.errorState}>
        <p>Error loading contacts: {error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div className={styles.contactSelection}>
      <div className={styles.selectionHeader}>
        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.selectionControls}>
          <button onClick={handleSelectAll} className={styles.selectAllButton}>
            {selectedContacts.length === contacts.length
              ? 'Deselect All'
              : 'Select All'}
          </button>
          <span className={styles.selectionCount}>
            {selectedContacts.length} of {contacts.length} selected
          </span>
        </div>
      </div>

      <div className={styles.contactsList}>
        {filteredContacts.length === 0 ? (
          <p className={styles.noResults}>No contacts found</p>
        ) : (
          filteredContacts.map((contact) => (
            <div
              key={contact.id}
              className={`${styles.contactItem} ${
                selectedContacts.includes(contact.id) ? styles.selected : ''
              }`}
              onClick={() => onToggleContact(contact.id)}
            >
              <div className={styles.contactCheckbox}>
                <input
                  type="checkbox"
                  checked={selectedContacts.includes(contact.id)}
                  onChange={() => {}}
                  readOnly
                />
              </div>
              <div className={styles.contactInfo}>
                <span className={styles.contactName}>
                  {contact.phone_number}
                </span>
                <span className={styles.contactEmail}>
                  {contact.first_name}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ContactSelection;
