import React from 'react'
import './Header.css'
import { Download, Heart, Forward, Ellipsis } from 'lucide-react';


const Cards = (props) => {
  return (
      <div className="card">
        <div className="top">
            <h2>0 {props.num}</h2>
            <div className="text">
                <h4>{props.name}</h4>
            <p>{props.profession}</p>
            </div>
        </div>
        <div className="bottom">
            <img src={props.image} alt="shiv Photo" />
            <div className="icon">
                <Download />
                <Heart />
                <Forward />
                <Ellipsis />
            </div>
        </div>
      </div>
  )
}

export default Cards


// https://i.pinimg.com/1200x/74/4c/6d/744c6db9d1b0ef39672febb991e7b4fa.jpg