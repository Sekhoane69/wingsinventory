import React from 'react';
import what1 from './../what1.jpg'
import what2 from './../what2.jpg'
import what3 from './../what3.jpg'

function Front() {
  return (
    <div>
      <h1>Welcome to wings cafe</h1>
      <p>we are so glad you foiund us. come and explore our mouth watering food.</p>
      <img src={what1} alt='what1.jpg'></img>
      <img src={what2} alt='what2.jpg' width={275}></img>
      <img src={what3} alt='what3.jpg' width={275}></img>
    </div>
  );
}

export default Front;