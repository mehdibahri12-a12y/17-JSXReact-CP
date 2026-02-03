
import './App.css'
import product from './data/product'
import Image from './components/Image'
import Name from './components/Name'
import Price from './components/Price'
import Description from './components/Description'


function App() {
  

  return (
    <div className='card'>
      <Image imgurl={product.imgurl}/>
      <Name name={product.name}/>
      <Price price={product.price}/>
      <Description description={product.description}/>
      
    </div>
  )
}

export default App
