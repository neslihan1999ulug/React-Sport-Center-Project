import Header from '../component/Header'
import Signup from '../component/Signup'
import Details from '../component/Details'

function Home() {

  return (
    <div className="home-container">
    {/* header section start */}
        <Header />
        {/* home section start */}
          <section className="home" id="home">
              <div className="home-btn">POWERFULL</div>
              <h1>Group
                  <br className="br-class" />Practice
                  <br />With Trainer
              </h1>
              <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Fugiat amet optio in aliquam dolore reprehenderit
                  nihil repellat nulla velit! Excepturi quidem aliquid, sit alias at error molestias dignissimos.sit alias at
                  error molestias dignissimos. Excepturi quidem aliquid, sit alias.
              </p>
              <div className="home-buttons">
                    <Signup />
                    <Details />
              </div>
          </section>
      </div>
  );
}

export default Home;