function Card({ image, title, description }) {
  return (
    <div>
      <img src={image} alt={title} width="200" />
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

export default Card