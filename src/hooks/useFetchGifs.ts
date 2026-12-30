/*
  Hook personalizado
  NOTA: este archivo tiene extension ts y no tsx porque solo tiene codigo typescript y nada de HTML
*/

import { useEffect, useState } from "react";
import { getGifs } from '../actions/get-gifs-by-query'
import type { Giphy } from '../interfaces'

export const useFetchGifs = ( category: string ) => {

  // Hooks
  const [images, setImages] = useState<Giphy[]>([]);
  const [isLoading, setIsLoading] = useState( true )

  useEffect( () =>{
    // Funciones
    const getImages = async() => {
      const newImages = await getGifs(category);
      setImages( newImages );
      setIsLoading(false);
    }

    getImages();
  }, [category] );

  return ({
    images,
    isLoading
  })
}
