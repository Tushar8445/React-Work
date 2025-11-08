import React from 'react'
import Header from './components/header'
import Cards from './components/Cards'
import './index.css'
import { Key } from 'lucide-react'



const App = () => {

  const user = [
    {
      key:1,
      num:1,
      name:'Rohit Sharma',
      profession:'Cricketer',
      image:'https://i.pinimg.com/1200x/74/4c/6d/744c6db9d1b0ef39672febb991e7b4fa.jpg'
    },
    {
      key:3,
      num:2,
      name:'Virat Kohli',
      profession:'Cricketer',
      image:'https://i.pinimg.com/736x/50/e7/73/50e7733909c28d6bf0c2f8a26f736e7d.jpg'

    },
    {
      key:3,
      num:3,
      name:'Narendra Modi',
      profession:'Prime Minister',
      image:'https://i.pinimg.com/736x/ff/17/4a/ff174a0458f540473331051d9dfab522.jpg'

    },
    {
      key:3,
      num:4,
      name:'Tony Stark',
      profession:'Avenger',
      image:'https://i.pinimg.com/1200x/47/ef/9c/47ef9c4bf5f42083e072c3583ce394a9.jpg'

    },
    {
      key:3,
      num:5,
      name:'Thor',
      profession:'Avenger',
      image:'https://i.pinimg.com/1200x/d8/8d/41/d88d4171b97b8eba2b1382a09deb7dc8.jpg'

    }
  ];
  
  user.map(function(elem){
    console.log(elem);
    
  })

  return (
    <div>
      <Header/>
      <div className='parent'>
      {
        user.map(function(elem){
          return <Cards name = {elem.name} profession={elem.profession} num = {elem.num} image={elem.image}/>
        })
      }
      </div>
    </div>
  )
}

export default App
