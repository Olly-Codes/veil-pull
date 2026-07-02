import Footer from "../components/Footer";
import permanentData from "../data/permanent.json";

const Permanent = ({ handleRateDistribution }) => {

    const bannerData = handleRateDistribution(permanentData);

    return (
        <section className="permanent-section">
            <h1>Permanent Section</h1>
            <Footer />
        </section>
    );
};

export default Permanent;