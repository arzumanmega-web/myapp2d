import React from 'react'
import Main_article from './Main_article'

export default function Main({ handleCardClick, handleCardClickFeedBack, Movies }) {
    return (
        <main className='movies-row'>
            {Movies.map((Movie, index) => (
                <Main_article key={index} handleCardClick={handleCardClick} handleCardClickFeedBack={handleCardClickFeedBack} Movie={Movie} />
            ))}
        </main>
    )
}
