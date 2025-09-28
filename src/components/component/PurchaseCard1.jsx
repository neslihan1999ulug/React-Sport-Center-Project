import React from 'react'

function PurchaseCard1() {
    return (
        <div className="card-info">
            <img src="../public/images/purchase1.jpg" alt="purchase1" />
            <span className="title">Kettlebell / 5kg </span>
            <p className="subtitle"><span>89,99$</span> / 59,99$</p>
            <div className="card-footer">
                <i className="fa-solid fa-cart-shopping"></i>
                <p>Add to Cart</p>
            </div>
        </div>
    )
}

export default PurchaseCard1
