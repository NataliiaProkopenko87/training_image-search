import ImageItem from './ImageItem';

function ImageList({images}) {
  return (
    <div>
        {images.map((image) => (
          <ImageItem key={image.id} image={image} />
        ))}
    </div>
  );
}

export default ImageList;
