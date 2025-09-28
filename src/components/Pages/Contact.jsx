import React from 'react'
import Form from '../component/form'
import Map from '../component/map'
import Info from '../component/info'
function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <h1>CONTACT US</h1>
        <p className="description">Get in touch with us for any inquiries, feedback, or to schedule a visit. We're here to help you on your fitness journey.</p>
        <div className="layout">
          {/*  info and form content here  */}
          <div className="form-info">
            {/* info content start  */}
            <Info />
            {/* info content end  */}

            {/* form content start */}
            <Form />
            {/* form content end  */}
          </div>
          {/* info and form content end  */}

          {/* map content start */}
          <div className="map-container">
            <Map />
          </div>
          {/* map content end  */}
        </div>
      </div>
    </section>
  )
}

export default Contact