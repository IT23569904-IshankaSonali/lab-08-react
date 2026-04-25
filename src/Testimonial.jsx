function Testimonial({ name, quote, image }) {
  return (
    <div style={{
      backgroundColor: '#f9f9f9',
      borderLeft: '5px solid #764ba2',
      borderRadius: '10px',
      padding: '30px',
      margin: '20px auto',
      maxWidth: '600px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
      textAlign: 'center'
    }}>
      <img 
        src={image} 
        alt={name}
        style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          objectFit: 'cover',
          marginBottom: '15px',
          border: '3px solid #764ba2'
        }} 
      />
      <p style={{ fontSize: '1.1rem', fontStyle: 'italic', color: '#555', marginBottom: '15px' }}>
        "{quote}"
      </p>
      <h4 style={{ color: '#764ba2', margin: 0 }}>— {name}</h4>
    </div>
  )
}

export default Testimonial