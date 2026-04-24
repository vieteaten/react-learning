import { useState } from "react";

export default function StarRating({ noOfStars = 5}) {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);

    // Hàm xử lý khi người dùng click vào sao sau khi đã đánh giá 1 lần (số sao đã đánh giá phải tương đương với số sao đã đánh giá trước đó)
    function handleClick(getCurrentRating) {
        setRating(getCurrentRating == rating ? 0 : getCurrentRating);
    }
    function handleMouseEnter(getCurrentRating) {
        setHover(getCurrentRating);
    }
    function handleMouseLeave() {
        setHover(rating);
    }

    return (
        <div className="star-rating" style = {{display: "flex", gap: '5px'}}>
            {[...Array(noOfStars)].map((_, index) => {
                const starValue = index + 1;
                return (
                    <button key = {starValue} style={{
                        backgroundColor: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '40px',
                        color: starValue <= (hover || rating) ? 'gold' : 'gray',
                        transition: 'transform 0.2s',}}

                        onClick={() => handleClick(starValue)}
                        onMouseEnter={() => handleMouseEnter(starValue)}
                        onMouseLeave={() => handleMouseLeave()}
                    >
                        &#9733;
                    </button>
                );
            })}
        </div>
    );
}

