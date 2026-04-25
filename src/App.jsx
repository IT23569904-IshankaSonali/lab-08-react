import Greeting from './Greeting'
import NavBar from './NavBar'
import Footer from './Footer' 
import Card from './Card'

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
      <Footer />
    </div>
  )
}

export default App