import Footer from "../components/Footer";
import featuredData from "../data/featured.json";

const Featured = ({ handleRateDistribution, handlePull, handleMultiPull }) => {

    const bannerData = handleRateDistribution(featuredData);

    return (
        <section className="featured-section">
            <h1>Featured Section</h1>
            <Footer 
                bannerData={bannerData}
                handlePull={handlePull}
                handleMultiPull={handleMultiPull}
            />
        </section>
    );
};

export default Featured;