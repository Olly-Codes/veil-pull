const Header = ({ currency }) => {
    return (
        <header className="header-content">
            <div className="logo-wrapper">
                <p>
                    <span className="logo-icon"></span>
                    Veils
                </p>
            </div>
            <div className="currency-wrapper">
                <ul className="currency-btn-wrapper">
                    <li className="currency">
                        {currency}
                        <span className="add-icon">+</span>
                    </li>
                    <li className="btn-close">x</li>
                </ul>
            </div>
        </header>
    );
};

export default Header;