const PullResultsModal = ({ results, onClose }) => {

    return (
        <section className="results-overlay" onClick={onClose}>
            <div className="results-panel" onClick={(e) => e.stopPropagation()}>
                <div className="results-wrapper">
                    {results.map((item, i) => (
                        <div
                            key={i}
                            className={`result-card rarity-${item.rarity}`}
                            style={{ animationDelay: `${i * 0.1}s`}}
                        >
                           <div className="results-img-wrapper">
                                <img src={item.image} alt={item.name} />
                           </div>
                           <p>{item.name}</p> 
                        </div>
                    ))}
                </div>
                <button className="close-modal-btn" onClick={onClose}>Continue</button>
            </div>
        </section>
    );
};

export default PullResultsModal;