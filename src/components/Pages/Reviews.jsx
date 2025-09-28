import React from 'react'
import ReviewCards from '../component/ReviewCards'

function Reviews() {
  return (
    <section className="reviews" id="reviews">
      <div className="reviews-container">
        <h1>REVIEW CLIENT</h1>
        <p className="description">We value our clients' feedback and continuously strive to improve our services.clients' feedback and continuously.</p>
        {/* reviews-card-group  */}
        <ReviewCards />

      </div>
    </section>
  )
}

export default Reviews