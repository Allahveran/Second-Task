import cardImg from "../assets/images/gold-card.webp";
const Cards = () => {
  return (
    <div className="card">
      <div className="goldCard">
        <img src={cardImg} alt="" />
      </div>
      <div className="rightSide">
        <div className="topSide">
          <div className="leftTop">
            <h2>UCard</h2>
            <p>
              UCard - kredit və multivalyutalı debet kartını özündə birləşdirən
              tək kartdır.
            </p>
          </div>
          <div className="rightTop">
            <button>
              Ətraflı <i class="fa-solid fa-right-long"></i>
            </button>
          </div>
        </div>
        <div className="bottomSide">
          <div className="left">
            <p>Multivalyutalı</p>
            <p> tək kart</p>
          </div>
          <div className="center">
            <p>40 günədək</p>
            <p>faizsiz kredit</p>
          </div>
          <div className="right">
            <p>24 ayadək</p>
            <p>faizsiz alış-veriş</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
