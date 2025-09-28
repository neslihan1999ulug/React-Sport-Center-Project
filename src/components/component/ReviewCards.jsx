import React from 'react'

function ReviewCards() {
    return (
        <div className="reviews-cards">
            {/* review card 1  */}
            <div className="reviews-card">
                <div className="review-info">
                    <img src="/images/client1.jpg" alt="" />
                    <div className="info-text">
                        <h2>Diet Expert</h2>
                        <p>CFO</p>
                    </div>
                </div>
                <div className="content">
                    <p className="quote">"The trainers are fantastic! I've never felt better.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit."</p>
                </div>
            </div>
            {/* review card 2  */}
            <div className="reviews-card">
                <div className="review-info">
                    <img src="/images/client2.jpg" alt="" />
                    <div className="info-text">
                        <h2>Cardio Trainer</h2>
                        <p>CEO</p>
                    </div>
                </div>
                <div className="content">
                    <p className="quote">"The facilities are top-notch and the atmosphere is motivating. Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, "</p>
                </div>
            </div>
        </div>
    )
}

export default ReviewCards