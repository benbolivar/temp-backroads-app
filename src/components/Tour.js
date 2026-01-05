const Tour = (tour) => {
    return (
        <article className='tour-card'>
            <div className='tour-img-container'>
                <img src={tour.img} className='tour-img' alt='' />
                <p className='tour-date'>{tour.date}</p>
            </div>
            <div className='tour-info'>
                <div className='tour-title'>
                    <h4>{tour.title}</h4>
                </div>
                <p>{tour.text}</p>
                <div className='tour-footer'>
                    <p>
                        <span>
                            <i className={tour.icon}></i>
                        </span>
                        {` ${tour.country}`}
                    </p>
                    <p>{tour.duration}</p>
                    <p>{tour.price}</p>
                </div>
            </div>
        </article>
    );
};
export default Tour;
