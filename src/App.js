import React from 'react'
import { useState } from 'react';
import Header from './MyCinemaCompanents/Header'

import Main from './MyCinemaCompanents/Main';
import { Movies } from './MyClass/Movies';
import Section from './MyCinemaCompanents/Section';



export default function App() {
  console.log(Movies);
  const newMovies = Movies;


  const [movies, setMovies] = useState([
    { navbar_name: 'Cinema', navbar_value: '' },
    { navbar_name: 'Name', navbar_value: '' },
    { navbar_name: 'Address', navbar_value: '' },
    { navbar_name: 'Rating', navbar_value: '' }
  ]);
  const handleCardClick = (Movie) => {
    setMovies([
      { navbar_name: 'Cinema', navbar_value: Movie.cinemaName },
      { navbar_name: 'Name', navbar_value: Movie.name },
      { navbar_name: 'Address', navbar_value: Movie.cinemaAddress },
      { navbar_name: 'Rating', navbar_value: Movie.cinemaRating }
    ]);
  };
  const [feedbacks, setFeedback] = useState([]);

  const handleCardClickFeedBack = (movieFeedbacks) => {
    setFeedback(movieFeedbacks ?? []);
  };

  return (
    <div className="cinema-page">
      <Header cine_props={movies} />
      <Main handleCardClick={handleCardClick} handleCardClickFeedBack={handleCardClickFeedBack} Movies={newMovies} />
      <Section feedbacks={feedbacks} />
    </div>


  )
}
