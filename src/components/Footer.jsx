const Footer = ({ bannerData, handlePull, handleMultiPull }) => {
    return (
        <footer className="footer-content">
            <div className="pull-btn-wrapper">
                <button 
                    onClick={() => handlePull(bannerData)} 
                    type="button single-pull"
                >
                    Veil x 1
                </button>
                <button 
                    onClick={() => handleMultiPull(bannerData)} 
                    type="button multi-pull"
                >
                    Veil x 10
                </button>
            </div>
        </footer>
    );
};

export default Footer;