import React from 'react'
import Article_div1 from './Article_div1'
import Article_div2 from './Article_div2'

export default function Main_article({ handleCardClick, handleCardClickFeedBack, Movie }) {
    return (
        <article className='movie-circle-card'>

            <Article_div1 handleCardClick={handleCardClick} handleCardClickFeedBack={handleCardClickFeedBack} Movie={Movie} />
            <Article_div2 Movie={Movie} />


        </article>
    )
}
