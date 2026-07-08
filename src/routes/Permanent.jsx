import Footer from "../components/Footer";
import permanentData from "../data/permanent.json";

const Permanent = ({ handleRateDistribution, handlePull, handleMultiPull }) => {

    const bannerData = handleRateDistribution(permanentData);

    return (
        <section className="permanent-section">
            <div className="permanent-title">
                <h1>Character Permanent Veil</h1>
                <h2>Tidal Rewards</h2>
            </div>
            <div className="permanent-text">
                <p>Every <span>10</span> or so Veils might guarantee a 4-star or above item.</p>
                <p>A 5-star Character is guaranted within <span>80</span> Veils</p>
            </div>
            <Footer 
                bannerData={bannerData}
                handlePull={handlePull}
                handleMultiPull={handleMultiPull}
            />
        </section>
    );
};

export default Permanent;