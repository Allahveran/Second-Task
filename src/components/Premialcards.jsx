const Premialcards = ({ data }) => {
  return (
    <div className="premialCards">
      <div className="imageCards">
        <img src={data.image} alt="image" />
      </div>
      <h1 className="title">{data.title}</h1>
      <p className="info">{data.details}</p>
      <button>
        Ətraflı <i class="fa-solid fa-right-long"></i>
      </button>
    </div>
  );
};

export default Premialcards;
