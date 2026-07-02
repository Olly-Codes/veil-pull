import Footer from "../components/Footer";
import permanentData from "../data/permanent.json";

const Permanent = ({ handleRateDistribution, handlePull }) => {

    const bannerData = handleRateDistribution(permanentData);

    return (
        <section className="permanent-section">
            <h1>Permanent Section</h1>
            <Footer handlePull={handlePull} bannerData={bannerData}/>
        </section>
    );
};

export default Permanent;