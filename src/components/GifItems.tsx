import type { Giphy } from '../interfaces';

type GifItemsProps = Pick<Giphy, 'url' | 'title'>;

export const GifItems = ({ url, title}: GifItemsProps) => {
  return (
    <div className="card">
      <img src={ url } alt={ title } />
      <p>{ title }</p>
    </div>
  )
}
