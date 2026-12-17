import React from 'react'

export default function Article_div1({ handleCardClick, handleCardClickFeedBack, Movie }) {

    //console.log(Movie.feedbacks[0].fullName);


    return (
        <div onClick={() => {
            handleCardClick({
                cinemaName: Movie.cinemaName,
                name: Movie.name,
                cinemaAddress: Movie.cinemaAddress,
                cinemaRating: Movie.cinemaRating,
            });
            handleCardClickFeedBack(Movie.feedbacks);
        }}

            className='circle-visual'>

            <span className='image-placeholder-text'></span>
            <img src={Movie.img} alt={Movie.name} />

            <div className='meta-overlay-box'>
                <p><strong>Date:</strong> {Movie.releaseDate}</p>
                <p><strong>Rating:</strong> ★ {Movie.rating} ({Movie.voteCount} votes)</p>
                <p><strong>Genres:</strong> {Movie.genres}</p>
            </div>
        </div>
    )
}
