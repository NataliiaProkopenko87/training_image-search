import axios from 'axios';

const KEY = '8BLeNs25hvPyxp-1sQsUUtkzDRQi5odKXgIK069Yvg0';

export default axios.create({
  baseURL: 'https://api.unsplash.com',
  headers: {
    Authorization: `Client-ID ${KEY}`
  }
});