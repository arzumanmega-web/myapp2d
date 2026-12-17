import React from 'react'

export default function Article_div2({Movie}) {
    return (
        <div className='hover-details-box'>
            <p><strong>Name:</strong>{Movie.name}</p>
            <p><strong>Genre:</strong> {Movie.genres}</p>
            <p><strong>Rejissor:</strong> {Movie.rejissor}</p>
            <p><strong>Finance:</strong> <strong>{Movie.finance} $</strong> </p>
            <p><strong>Description:</strong> {Movie.description}</p>
        </div>
    )
}
