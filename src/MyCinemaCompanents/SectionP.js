import React from 'react'

export default function SectionP({ feedback }) {
    return (
        <div>
            <br />
            <h5>{feedback.fullName ? 'Username:' : 'No feedback yet'} {feedback.fullName}</h5>
            <p className='feedback-text'>{feedback.fullName ? "Content: " : ""}
                {feedback.content}
            </p>
            <br />
        </div>
    )
}
