import React from 'react'
import SectionP from './SectionP'

export default function Section({ feedbacks }) {
    return (
        <section className='feedback-box'>
            <h2 className='feedback-title'>Feedback about the cinema</h2>
            {

                feedbacks.map((feedback) => (
                    <SectionP key={feedback.fullName} feedback={feedback} />
                ))

            }

        </section>
    )
}
