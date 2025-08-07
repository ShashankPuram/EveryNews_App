import React from "react";

const NewsItem = (props) => {
    let { title, description, imageUrl, newsUrl, author, publishedAt,source,badgeColor} = props;
    return (
      <div>
        <div className="card h-100 d-flex flex-column">
          <span className = {`position-absolute top-0 start-50 translate-middle badge rounded-pill ${badgeColor}`} style = {{left : '50%' , zIndex : '1'}}>{source}</span>
          <img src={imageUrl} className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title"  style={{ minHeight: "3rem", overflow: "hidden" }}> {title}.....</h5>
            <p className="card-text" style={{ minHeight: "4rem", overflow: "hidden" }}> {description}.....</p>
            <p className="card-text">
              <small className="text-body-secondary">
                By {author} on {new Date(publishedAt).toGMTString()}
              </small>
            </p>
            <a 
              href={newsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-warning"
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    );
}

export default NewsItem;
