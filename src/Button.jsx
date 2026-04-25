function Button({ label, size, style }) {
  const sizes = {
    small: { padding: '8px 16px', fontSize: '13px' },
    medium: { padding: '12px 28px', fontSize: '15px' },
    large: { padding: '16px 36px', fontSize: '17px' }
  }

  const styles = {
    primary: { background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white' },
    secondary: { background: 'linear-gradient(135deg, #11998e, #38ef7d)', color: 'white' },
    danger: { background: 'linear-gradient(135deg, #f953c6, #b91d73)', color: 'white' }
  }

  return (
    <button style={{
      ...sizes[size],
      ...styles[style],
      border: 'none',
      borderRadius: '25px',
      cursor: 'pointer',
      fontWeight: 'bold',
      letterSpacing: '1px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
      margin: '8px',
      transition: 'transform 0.2s',
    }}
      onMouseOver={e => e.target.style.transform = 'scale(1.05)'}
      onMouseOut={e => e.target.style.transform = 'scale(1)'}
    >
      {label}
    </button>
  )
}

export default Button