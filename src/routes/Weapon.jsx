import Footer from "../components/Footer";
import weaponData from "../data/weapon.json";


const Weapon = ({ handleRateDistribution, handlePull, handleMultiPull }) => {

    const bannerData = handleRateDistribution(weaponData);

    return (
        <section className="weapon-section">
            <div className="weapon-title">
                <h1>Featured Weapon Veil</h1>
                <h2>Thunder Gaze</h2>
            </div>
            <div className="weapon-text">
                <p>Every <span>10</span> or so Veils might guarantee a 4-star or above item.</p>
                <p>A 5-star Weapon is guaranted within <span>80</span> Veils</p>
            </div>
            <Footer 
                bannerData={bannerData}
                handlePull={handlePull}
                handleMultiPull={handleMultiPull}
            />
        </section>
    );
};

export default Weapon;