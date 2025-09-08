import React from 'react';
import RatingStar from '../../image/Rating.png';

const CourseCard = ({ thumbnail, title, description, instructorAvatar, instructorName, instructorTitle, rating, reviews, price }) => {
    return (
        <div className="course-card">
            <img src={thumbnail} alt={`Course Thumbnail for ${title}`} />
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="instructor-info">
                <img src={instructorAvatar} alt={`Instructor avatar for ${instructorName}`} className="instructor-avatar" />
                <div>
                    <h4>{instructorName}</h4>
                    <p className="instructor-title">{instructorTitle}</p>
                </div>
            </div>
            <div className="course-meta">
                <div className="course-rating">
                    <img src={RatingStar} alt="Star Rating" />
                    <span>{rating}</span>
                    <span>({reviews})</span>
                    <span className="course-price">{price}</span>
                </div>
            </div>
        </div>
    );
};

export default CourseCard;