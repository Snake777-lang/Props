import React from 'react';
import Image from './../../assets/img/1.png'
const UserCard = ({ image, name, position, department }) => {
  return (
    <div className="bg-white w-48 pt-48 rounded-md overflow-hidden shadow-sm">
      <img src={Image} alt={name} className="w-48 h-48 object-cover" />
      <div className="p-4 text-center">
        <h2 className="text-lg font-semibold text-gray-900">{name}</h2>
        <p className="text-sm text-gray-700">{position}</p>
        <p className="text-sm text-gray-500">{department}</p>
      </div>
    </div>
  );
};

export default UserCard;
