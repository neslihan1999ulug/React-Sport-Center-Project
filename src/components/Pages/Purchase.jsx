import React from 'react'
import PurchaseCard1 from '../component/PurchaseCard1'
import PurchaseCard2 from '../component/PurchaseCard2'
import PurchaseCard3 from '../component/PurchaseCard3'
import PurchaseCard4 from '../component/PurchaseCard4'

function Purchase() {
  return (
    <section className="purchase" id="purchase">
      <div className="purchase-container">
        <h1>PURCHASE FROM US</h1>
        <p className="description">Purchase your favorite classes and products from our online store. We offer a wide range of fitness equipment.
        </p>
        <div className="card-group">
          {/* card-1  */}
          <PurchaseCard1 />
          {/* card-2  */}
          <PurchaseCard2 />
          {/* card-3  */}
          <PurchaseCard3 />
          {/* card-4  */}
          <PurchaseCard4 />
        </div>
      </div>
    </section>
  )
}

export default Purchase