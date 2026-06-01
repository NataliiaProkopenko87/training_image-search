

function ImageItem({image}) {
    
  return (
    <img src={image.urls.small} 
    alt={image.description} />
  );
}

export default ImageItem;