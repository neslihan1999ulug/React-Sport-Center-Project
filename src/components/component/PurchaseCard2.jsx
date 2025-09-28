import React from 'react'

function PurchaseCard2() {
    return (
        <div className="card-info">
          <img src="../public/images/purchase2.jpg" alt="purchase2" />
          <span className="title">Treadmill</span>
          <p className="subtitle"><span>899,9$</span> / 599,9$</p>
          <div className="card-footer">
            <i className="fa-solid fa-cart-shopping"></i>
            <p>Add to Cart</p>
          </div>
        </div>
    )
}

export default PurchaseCard2
