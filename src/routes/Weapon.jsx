import Footer from "../components/Footer";
import weaponData from "../data/weapon.json";


const Weapon = ({ handleRateDistribution, handlePull, handleMultiPull }) => {

    const bannerData = handleRateDistribution(weaponData);

    return (
        <section className="weapon-section">
            <h1>Weapon Section</h1>
            <Footer 
                bannerData={bannerData}
                handlePull={handlePull}
                handleMultiPull={handleMultiPull}
            />
        </section>
    );
};

export default Weapon;