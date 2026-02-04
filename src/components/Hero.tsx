import imgage from '../assests/pexels-polina-tankilevitch-4109133.jpg';

export default function Hero() {
  return (
    <section className="hero">
      <div className="heroInner">
        <div className="heroLeft">
          <h1 className="heroTitle">
            All You Need For <br />
            <span className="heroAccent">Perfect Breakfast</span>
          </h1>

          <p className="heroDesc">
            Start your day with the finest ingredients for a nutritious and
            delicious breakfast. We provide fresh, high-quality products to make
            your mornings special.
          </p>

          <div className="heroBtns">
            <button className="btnPrimary" type="button">
              Buy Now
            </button>
            <button className="btnOutline" type="button">
              See More <span className="arrow">→</span>
            </button>
          </div>
        </div>

        <div className="heroRight">
          <div className="heroImgWrap">
            <img className="heroImg" src={imgage} alt="Breakfast" />
          </div>
        </div>
      </div>
    </section>
  );
}
