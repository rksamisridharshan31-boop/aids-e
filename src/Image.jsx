const Image = () => {
    return (
        <div>
            <img
                className="img"
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
                alt="Nike Shoe"
            />
             <div className="image-grid">
            <img src="https://i.pinimg.com/736x/83/76/78/8376786fac6fd29aa44084694b65f507.jpg" alt="Shoe 1" />
                 <img src="https://i.pinimg.com/736x/6a/0f/b3/6a0fb34a5bf5b08127faadbc1dea26b5.jpg" alt="Shoe 2" />
                 </div>
            <div className="content">
                <div className="text">
                    <h1>NIKE</h1>
                </div>

                <div className="button">
                    <button className="btn">Explore More</button>
                </div>
            </div>
        </div>
    )
}

export default Image