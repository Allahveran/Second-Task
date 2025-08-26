import Premialcards from "../components/Premialcards"
import { cardInfo } from "../db/data";

const About = () => {
  return (
    <section className="about">
        <div className="container">
            <div className="row">
                <div className="cardBox">
                    {cardInfo.map(item=> (<Premialcards data={item}/> ))}
                </div>
            </div>
        </div>
    </section>
  )
}

export default About