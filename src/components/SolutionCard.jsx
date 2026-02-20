import React from 'react';

const SolutionCard = ({ id, title, description, imageSrc, altText, onClick }) => {
    return (
        <div className="solution-card" onClick={() => onClick(id)}>
            <div className="card-image">
                <img src={imageSrc} alt={altText} />
                <div className="overlay"></div>
            </div>
            <div className="card-content">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </div>
    );
};

export default SolutionCard;
