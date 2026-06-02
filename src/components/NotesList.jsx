import React from 'react';
import NoteItem from './NoteItem';

function NotesList({
  notes,
  onDelete,
  onArchive,
  searchKeyword = '',
  dataTestId = 'notes-list',
}) {
  const hasNotes = notes && notes.length > 0;

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Tidak ada catatan
        </p>
      </div>
    );
  }

  const groupedNotes = notes.reduce((groups, note) => {
    const date = new Date(note.createdAt);

    const groupKey = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, '0')}`;

    if (!groups[groupKey]) {
      groups[groupKey] = [];
    }

    groups[groupKey].push(note);

    return groups;
  }, {});

  const formatGroupHeader = (groupKey) => {
    const [year, month] = groupKey.split('-');

    return new Date(year, month - 1).toLocaleDateString(
      'id-ID',
      {
        month: 'long',
        year: 'numeric',
      }
    );
  };

  return (
    <div className="notes-list" data-testid={dataTestId}>
      {Object.entries(groupedNotes)
        .sort(([keyA], [keyB]) => keyB.localeCompare(keyA))
        .map(([groupKey, groupedItems]) => (
          <section
            key={groupKey}
            className="notes-group"
            data-testid={`${groupKey}-group`}
          >
            <div className="notes-group__header">
              <h3 className="notes-group__title">{formatGroupHeader(groupKey)}</h3>

              <span
                className="notes-group__count"
                data-testid={`${groupKey}-group-count`}
              >
                {groupedItems.length} catatan
              </span>
            </div>

            <div className="notes-group__items">
              {groupedItems.map((note) => (
                <NoteItem
                  key={note.id}
                  note={note}
                  onDelete={onDelete}
                  onArchive={onArchive}
                  searchKeyword={searchKeyword}
                />
              ))}
            </div>
          </section>
        ))}
    </div>
  );
}

export default NotesList;