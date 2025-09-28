import React from 'react'

function Form() {
    return (
        <div className="form-container">
            <h2>Make An Appointment</h2>
            <form className="form">
                <div className="form-group">
                    <label htmlFor="name"></label>
                    <input type="text" id="name" placeholder="Your name" required />
                </div>
                <div className="form-group">
                    <label htmlFor="email"></label>
                    <input type="email" id="email" placeholder="Your email" required />
                </div>
                <div className="form-group">
                    <label htmlFor="message"></label>
                    <textarea id="message" rows="4" placeholder="Your message" required></textarea>
                </div>
                <button type="submit" className="submit-btn">Submit</button>
            </form>
        </div>
    )
}

export default Form