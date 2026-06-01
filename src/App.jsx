import { useState } from 'react';
import SearchBar from './components/SearchBar';
import ImageList from './components/ImageList';
import unsplash from './api/unsplash';

function App() {
  const [images, setImages] = useState([]);

  const searchImages = async (term) => {
    const response = await unsplash.get('/search/photos', {
      params: { query: term }
    });
    setImages(response.data.results);
  }
  return (
    <div>
      <SearchBar
        onSubmit={searchImages}
      />
      <ImageList images={images} />
    </div>
  )
}

export default App;