import Greeting from './Greeting'
import NavBar from './NavBar'
import Footer from './Footer' 
import Card from './Card'
import Button from './Button'

function App() {
  return (
    <div>
      <NavBar />
      <Greeting />
      <Card 
        image="https://picsum.photos/200"
        title="Sample Product"
        description="This is a sample product description."
      />
      <Button label="Click Me" size="small" style="primary" />
      <Button label="Submit" size="medium" style="secondary" />
      <Button label="Delete" size="large" style="danger" />
      <Footer />
    </div>
  )
}

export default App