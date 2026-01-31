import React, { Component } from 'react';
import './App.css';
import CourseCard from './CourseCard';


export default class App extends Component {
  constructor(){
    super();
    this.state = {courses:[
      {name:"Data Structure and Algorithm",duration:"40hrs", price:"RS.10,000",img:"1.png"},
      {name:"Ai for Mathematics",duration:"30hrs", price:"RS.18,000",img:"2.png"},
      {name:"Language Skills for Engineers",duration:"40hrs", price:"RS.1,250.99",img:"3.png"},
      {name:"Front End Development using React",duration:"35hrs", price:"RS.20,000",img:"4.png"},
    ]};
  }
  render() {
    const{courses} = this.state;
    return (
      <div>
        <div className='app'>
          <div className='header'>Course Catalog - 2500030985 - Bollineni Harshith</div>
          <div className='section'>
            {courses.map((data)=>(
              <CourseCard data = {data} />
            ))}
          </div>
          <div className='footer'>Designed by Bollineni Harshith</div>
        </div>
      </div>
    )
  }
}