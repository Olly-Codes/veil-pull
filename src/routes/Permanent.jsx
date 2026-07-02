import Footer from "../components/Footer";
import permanentData from "../data/permanent.json";

const Permanent = ({ handleRateDistribution, handlePull, handleMultiPull }) => {

    const bannerData = handleRateDistribution(permanentData);

    return (
        <section className="permanent-section">
            <h1>Permanent Section</h1>
            <Footer 
                bannerData={bannerData}
                handlePull={handlePull}
                handleMultiPull={handleMultiPull}
            />
        </section>
    );
};

export default Permanent;