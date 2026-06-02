import React from 'react';

class NoteSearch extends React.Component {
  constructor(props) {
    super(props);

    this.onKeywordChangeHandler =
      this.onKeywordChangeHandler.bind(this);
  }

  onKeywordChangeHandler(event) {
    this.props.onSearch(event.target.value);
  }

  render() {
    return (
      <div
        className="note-search"
        data-testid="note-search"
      >
        <input
          type="text"
          placeholder="Cari berdasarkan judul..."
          value={this.props.keyword}
          onChange={this.onKeywordChangeHandler}
          data-testid="note-search-input"
        />
      </div>
    );
  }
}

export default NoteSearch;