import {useState} from 'react';

function SearchBar({onSubmit}) {
  const [term, setTerm] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(term);
  }
  return (
    <form onSubmit={handleSubmit}>
        <input
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        placeholder="Search for images..."
        />
    </form>
  );
}

export default SearchBar;   