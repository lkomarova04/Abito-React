import './Card.css'
export const Card = ({title, price, address, data, img}) => {
  return (
    <a href="./product.html" className="card-item">
      <div className="card-item--img">
        <img src={img} alt="card-img" />
      </div>
      <h5 className="card-item--title">{title}</h5>

      <strong className="card-item--price">{price}</strong>
      <div className="card-item--desc-box">
        <span className="card-item--desc">
          {address}
        </span>
        <span className="card-item--desc">{data}</span>
      </div>
    </a>
  );
};
