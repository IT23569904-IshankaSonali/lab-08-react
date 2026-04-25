function Button({ label, size, style }) {
  const sizes = {
    small: { padding: '5px 10px', fontSize: '12px' },
    medium: { padding: '10px 20px', fontSize: '16px' },
    large: { padding: '15px 30px', fontSize: '20px' }
  }

  const styles = {
    primary: { backgroundColor: 'blue', color: 'white' },
    secondary: { backgroundColor: 'gray', color: 'white' },
    danger: { backgroundColor: 'red', color: 'white' }
  }

  return (
    <button style={{ ...sizes[size], ...styles[style], border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
      {label}
    </button>
  )
}

export default Button