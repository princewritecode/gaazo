import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const Rating = ({ value = 0, text }) =>
{
    const stars = [1, 2, 3, 4, 5];

    return (
        <div className="flex items-center gap-1.5 text-sm">
            <div className="flex items-center gap-0.5 text-amber-400" aria-label={`Rating: ${value} out of 5`}>
                {stars.map((star) => (
                    <span key={star}>
                        {value >= star ? (
                            <FaStar className="w-4 h-4" />
                        ) : value >= star - 0.5 ? (
                            <FaStarHalfAlt className="w-4 h-4" />
                        ) : (
                            <FaRegStar className="w-4 h-4" />
                        )}
                    </span>
                ))}
            </div>

            {text && <span className="text-xs text-gray-500">{text}</span>}
        </div>
    );
};

export default Rating;