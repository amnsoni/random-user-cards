import React from 'react'

const Card = ({ user }) => {
  const name = `${user?.name.title} ${user?.name.first} ${user?.name.last}`;  
  const {city, state, country} = user?.location || {};  
  const email = user?.email;
  const userName = user?.login.username;
  const age = user?.dob.age;
  const phone = user?.phone;
  const pictureUrl = user?.picture.large;
  const nationality = user?.nat;
  
  return (
    <div className='card'>
        <h2>{name}</h2>
        <p style={{ color: 'gray'}}>username - {userName}</p>
        <hr />
        <div className='card-body'>
            <div className='image-container'>
                <img src={pictureUrl} alt='user image' />
            </div>
            <div className="details-container">
                <p>{email}</p>
                <p>age - {age}</p>
                <p>phone - {phone}</p>              
                <p>{city}, {state}, {country}</p>
                <p>nationality - {nationality}</p>
            </div>  
        </div>
    </div> 
  )
}

export default Card