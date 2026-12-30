/*
  Este componente contiene los Gif para una categoria seleccionada.
  El componente hace:
  - la busqueda de los gif
  - les coloca el titulo
  - los presenta
*/
import { GifItems } from "./GifItems";
import { useFetchGifs } from "../hooks/useFetchGifs";


interface GifGridProps {
  category: string;
}

export const GifGrid = ({ category }: GifGridProps) => {

  // Hooks
  const { images, isLoading } = useFetchGifs(category);
  
  return (
    <>
      <h3>{ category }</h3>

      {
        isLoading && <h2>Cargando...</h2>
      }

      <div className={'card-grid'}>
        {
          images.map( (image) => (
            <GifItems 
              key={ image.id }
              {...image} />
          ))
        }
      </div>
    </>
  )
}
