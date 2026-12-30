// Realiza una busqueda en Giphy

import type {Giphy, GiphyResponse} from '../interfaces'
import { giphyApi } from './giphy.api';

export const getGifs = async (query: string): Promise<Giphy[]> => {

  const response = await giphyApi.get<GiphyResponse>('/search', { params: {
    q: query,
    limit: 10,
  }});

  // Armo la respuesta que necesito en base a los datos devueltos en la busqueda
  const gifs = response.data.data.map( gif => ({
    id: gif.id,
    title: gif.title,
    url: gif.images.downsized_medium.url
  }))

  return gifs;
 
}