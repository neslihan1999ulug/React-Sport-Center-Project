import React from 'react'

function Footer() {
  return (
    <footer className="footer">
    <div className="footer-container">
      <img className="logo-img" src="/images/logo.png" alt="Powerfull-logo" />
      <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatem ratione neque saepe quibusdam sunt. Repellat
        facilis assumenda voluptate, corporis ut laboriosam rem cum quas sunt amet, sequi dolores voluptas iste. 
      </p>
      <div className="footer-body">
        <div className="footer-info">
          <h2>Information</h2>
          <ul>
            <li><a href="#home">About Us</a></li>
            <li><a href="#classes">Classes</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div className="helpful-links">
          <h2>Helpful Links</h2>
          <ul>
            <li><a href="#">Services</a></li>
            <li><a href="#">Supports</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
  )
}

export default Footer