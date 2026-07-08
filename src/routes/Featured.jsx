import Footer from "../components/Footer";
import featuredData from "../data/featured.json";

const Featured = ({ handleRateDistribution, handlePull, handleMultiPull }) => {

    const bannerData = handleRateDistribution(featuredData);

    return (
        <section className="featured-section">
            <div className="featured-title">
                <h1>Featured Character Veil</h1>
                <h2>Lightning of Eternity</h2>
            </div>
            <div className="featured-text">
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

export default Featured;