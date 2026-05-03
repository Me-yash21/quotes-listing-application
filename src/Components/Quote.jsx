import React from "react";
import "./Quote.css";

const Quote = ({ tags, content, author }) => {
    return (
        <article className="quote-article">
            <div className="quote-container">
                {tags && tags.length ? (
                    <div className="quote-tags">
                        {tags.map((tag, index) => (
                            <span key={index} className="quote-tag">
                                {tag}
                            </span>
                        ))}
                    </div>
                ) : null}
                <div className="quote-content">
                    <p>{content}</p>
                </div>
                <div className="quote-author">
                    <p>{`— ${author}`}</p>
                </div>
            </div>
        </article>
    );
};

export default Quote;
