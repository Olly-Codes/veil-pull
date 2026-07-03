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
                    <li className="currency-wrapper">
                        <div className="currency">
                            {currency}
                        </div>
                        <div>
                            <span className="add-icon">+</span>
                        </div>
                    </li>
                    <li className="btn-close">
                        <p>X</p>
                    </li>
                </ul>
            </div>
        </header>
    );
};

export default Header;