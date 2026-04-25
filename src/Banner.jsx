function Banner({ title, subtitle, buttonText }) {
  return (
    <div style={{
      backgroundImage: 'linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)',
      color: 'white',
      padding: '80px 40px',
      textAlign: 'center',
      margin: '20px 0'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '15px' }}>{title}</h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '30px', opacity: '0.8' }}>{subtitle}</p>
      <button style={{
        padding: '14px 36px',
        fontSize: '16px',
        fontWeight: 'bold',
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        color: 'white',
        border: 'none',
        borderRadius: '25px',
        cursor: 'pointer',
        boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
      }}>
        {buttonText}
      </button>
    </div>
  )
}

export default Banner