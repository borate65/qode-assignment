
import React from "react";

const mockBlogs = [
  {
    id: 1,
    date: "Apr 18, 2024",
    title: "CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund",
    excerpt:
      "We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions...",
  },
  {
    id: 2,
    date: "Apr 3, 2024",
    title: "The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review",
    excerpt:
      "FY24 brought us a strong gain in our Focused portfolio, gently outperforming the Nifty50...",
  },
  {
    id: 2,
    date: "Apr 3, 2024",
    title: "The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review",
    excerpt:
      "FY24 brought us a strong gain in our Focused portfolio, gently outperforming the Nifty50...",
  },
  {
    id: 2,
    date: "Apr 3, 2024",
    title: "The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review",
    excerpt:
      "FY24 brought us a strong gain in our Focused portfolio, gently outperforming the Nifty50...",
  },
];

const Home = () => {
  return (
    <div className="content">
      <h1 className="page-title">Home</h1>
      <section className="grid-three">
        <div className="card">
          <div className="card-header">Get started</div>
          <div className="card-body small">
            Read our getting started guide to get the most out of your subscription.
          </div>
        </div>
         <div className="card">
          <div className="card-header">Community</div>
          <div className="card-body small">
            join the conversion on exclusive community on slack
          </div>
        </div>
        <div className="card">
          <div className="card-header">Visite website</div>
          <div className="card-body small">
           keep up with latest content with our website
          </div>
        </div>
      </section>

      <h2 className="section-title">Latest Posts</h2>
      <div className="blog-list">
        {mockBlogs.map(b => (
          <article key={b.id} className="blog-card">
            <div className="blog-date">{b.date}</div>
            <h3 className="blog-title">{b.title}</h3>
            <p className="blog-excerpt">{b.excerpt}</p>
            <button className="link-button">Read full post</button>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Home;
