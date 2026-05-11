import React, { useState } from 'react';
import './BlogPage.css';

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'Celebrations', 'Team Building', 'Events', 'Achievements', 'Culture'];

  const featuredPosts = [
    {
      id: 1,
      title: "Annual Day Celebration 2024: A Night to Remember",
      excerpt: "Join us as we celebrate our biggest annual event with music, dance, and unforgettable moments.",
      icon: "celebration",
      author: "Events Team",
      date: "March 15, 2024",
      readTime: "5 min read",
      category: "Celebrations",
      featured: true,
      comments: 45,
      likes: 234
    },
    {
      id: 2,
      title: "Team Building Adventure: Trek to Western Ghats",
      excerpt: "Our team conquered new heights together, strengthening bonds and creating memories.",
      icon: "hiking",
      author: "HR Team",
      date: "March 12, 2024",
      readTime: "6 min read",
      category: "Team Building",
      featured: true,
      comments: 32,
      likes: 189
    }
  ];

  const allPosts = [
    {
      id: 3,
      title: "Diwali Celebrations: Festival of Lights at Office",
      excerpt: "Colorful celebrations, delicious sweets, and joyful moments shared by everyone.",
      icon: "emoji_events",
      author: "Culture Team",
      date: "March 10, 2024",
      readTime: "4 min read",
      category: "Celebrations",
      comments: 28,
      likes: 156
    },
    {
      id: 4,
      title: "Hackathon Success: 48 Hours of Innovation",
      excerpt: "Our developers showcased incredible creativity and problem-solving skills.",
      icon: "code",
      author: "Tech Team",
      date: "March 8, 2024",
      readTime: "7 min read",
      category: "Achievements",
      comments: 41,
      likes: 267
    },
    {
      id: 5,
      title: "Weekend Getaway: Beach Retreat & Fun Activities",
      excerpt: "Relaxing beach vacation with team games, bonfire, and great conversations.",
      icon: "beach_access",
      author: "Events Team",
      date: "March 5, 2024",
      readTime: "5 min read",
      category: "Team Building",
      comments: 67,
      likes: 423
    },
    {
      id: 6,
      title: "New Office Inauguration: A New Chapter Begins",
      excerpt: "Celebrating our new workspace with cutting-edge amenities and modern design.",
      icon: "business_center",
      author: "Admin Team",
      date: "March 3, 2024",
      readTime: "4 min read",
      category: "Events",
      comments: 23,
      likes: 178
    },
    {
      id: 7,
      title: "Employee of the Year Award Ceremony",
      excerpt: "Recognizing outstanding contributions and dedication of our team members.",
      icon: "military_tech",
      author: "HR Team",
      date: "February 28, 2024",
      readTime: "6 min read",
      category: "Achievements",
      comments: 34,
      likes: 201
    },
    {
      id: 8,
      title: "Cultural Day: Celebrating Diversity at Work",
      excerpt: "Employees showcased their cultural heritage through food, music, and traditional attire.",
      icon: "diversity_3",
      author: "Culture Team",
      date: "February 25, 2024",
      readTime: "5 min read",
      category: "Culture",
      comments: 52,
      likes: 312
    },
    {
      id: 9,
      title: "Sports Day: Cricket Tournament Highlights",
      excerpt: "Friendly matches, team spirit, and thrilling moments on the field.",
      icon: "sports_cricket",
      author: "Sports Committee",
      date: "February 22, 2024",
      readTime: "7 min read",
      category: "Team Building",
      comments: 89,
      likes: 567
    },
    {
      id: 10,
      title: "Christmas Party: Joyful Celebrations at Work",
      excerpt: "Secret Santa, delicious feast, and heartwarming moments shared together.",
      icon: "festival",
      author: "Events Team",
      date: "February 20, 2024",
      readTime: "4 min read",
      category: "Celebrations",
      comments: 31,
      likes: 189
    },
    {
      id: 11,
      title: "Company Achievements: Milestones of 2023",
      excerpt: "Celebrating our growth, client successes, and industry recognition.",
      icon: "trending_up",
      author: "Leadership Team",
      date: "February 18, 2024",
      readTime: "6 min read",
      category: "Achievements",
      comments: 43,
      likes: 278
    },
    {
      id: 12,
      title: "Wellness Workshop: Mental Health Awareness",
      excerpt: "Interactive session focused on mindfulness, stress management, and wellbeing.",
      icon: "self_improvement",
      author: "Wellness Team",
      date: "February 15, 2024",
      readTime: "5 min read",
      category: "Culture",
      comments: 27,
      likes: 156
    }
  ];

  const filteredPosts = allPosts.filter(post => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const popularTags = [
    "Celebrations", "Team Building", "Events", "Achievements", 
    "Culture", "Awards", "Sports", "Wellness"
  ];

  const recentPosts = allPosts.slice(0, 5);

  return (
    <div className="blog-page-container">
      <section className="blog-hero-section">
        <div className="blog-hero-content">
          <h1 className="blog-hero-title">
            Company Moments & 
            <span className="blog-gradient-text"> Celebrations</span>
          </h1>
          <p className="blog-hero-description">
            Discover the vibrant culture, exciting events, and memorable moments that make our workplace special.
          </p>
          <div className="blog-search-bar">
            <span className="material-icons-round blog-search-icon">search</span>
            <input 
              type="text" 
              placeholder="Search stories..." 
              className="blog-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="blog-hero-shapes">
          <div className="blog-shape blog-shape-1"></div>
          <div className="blog-shape blog-shape-2"></div>
          <div className="blog-shape blog-shape-3"></div>
        </div>
      </section>

      <section className="blog-featured-section">
        <div className="blog-section-header">
          <span className="blog-section-tag">Featured Stories</span>
          <h2 className="blog-section-title">Unforgettable Moments</h2>
          <p className="blog-section-subtitle">Hand-picked memories from our recent celebrations</p>
        </div>
        <div className="blog-featured-grid">
          {featuredPosts.map(post => (
            <div key={post.id} className="blog-featured-card">
              <div className="blog-featured-icon">
                <span className="material-icons-round">{post.icon}</span>
              </div>
              <div className="blog-featured-content">
                <span className="blog-post-category">{post.category}</span>
                <h3 className="blog-post-title">{post.title}</h3>
                <p className="blog-post-excerpt">{post.excerpt}</p>
                <div className="blog-post-meta">
                  <span className="blog-author">By {post.author}</span>
                  <span className="blog-date">{post.date}</span>
                  <span className="blog-read-time">{post.readTime}</span>
                </div>
                <div className="blog-post-stats">
                  <span><span className="material-icons-round">chat_bubble</span> {post.comments}</span>
                  <span><span className="material-icons-round">favorite</span> {post.likes}</span>
                </div>
                <button className="blog-read-more-btn">Read Article <span className="material-icons-round">arrow_forward</span></button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="blog-main-layout">
        <div className="blog-content-area">
          <div className="blog-categories-section">
            <div className="blog-categories-scroll">
              {categories.map(category => (
                <button
                  key={category}
                  className={`blog-category-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="blog-posts-grid">
            {filteredPosts.length > 0 ? (
              filteredPosts.map(post => (
                <article key={post.id} className="blog-post-card">
                  <div className="blog-post-icon">
                    <span className="material-icons-round">{post.icon}</span>
                  </div>
                  <div className="blog-post-content">
                    <span className="blog-post-category">{post.category}</span>
                    <h3 className="blog-post-title">{post.title}</h3>
                    <p className="blog-post-excerpt">{post.excerpt}</p>
                    <div className="blog-post-meta">
                      <span className="blog-author">By {post.author}</span>
                      <span className="blog-date">{post.date}</span>
                      <span className="blog-read-time">{post.readTime}</span>
                    </div>
                    <div className="blog-post-footer">
                      <div className="blog-post-stats">
                        <span><span className="material-icons-round">chat_bubble</span> {post.comments}</span>
                        <span><span className="material-icons-round">favorite</span> {post.likes}</span>
                      </div>
                      <button className="blog-read-more-link">Read More <span className="material-icons-round">arrow_forward</span></button>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="blog-no-results">
                <span className="material-icons-round blog-no-results-icon">search_off</span>
                <h3>No stories found</h3>
                <p>Try adjusting your search or filter to find what you're looking for.</p>
              </div>
            )}
          </div>
        </div>

        <aside className="blog-sidebar">
          <div className="blog-sidebar-widget">
            <h3 className="blog-widget-title">About Our Culture</h3>
            <div className="blog-widget-content">
              <p>We believe in celebrating every moment, big or small. Our workplace is filled with joy, creativity, and lasting friendships.</p>
              <button className="blog-learn-more-btn">Learn More</button>
            </div>
          </div>

          <div className="blog-sidebar-widget">
            <h3 className="blog-widget-title">Popular Tags</h3>
            <div className="blog-tags-cloud">
              {popularTags.map((tag, index) => (
                <span key={index} className="blog-tag">{tag}</span>
              ))}
            </div>
          </div>

          <div className="blog-sidebar-widget">
            <h3 className="blog-widget-title">Recent Stories</h3>
            <div className="blog-recent-posts">
              {recentPosts.map(post => (
                <div key={post.id} className="blog-recent-post">
                  <div className="blog-recent-icon">
                    <span className="material-icons-round">{post.icon}</span>
                  </div>
                  <div className="blog-recent-info">
                    <h4 className="blog-recent-title">{post.title}</h4>
                    <span className="blog-recent-date">{post.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="blog-sidebar-widget">
            <h3 className="blog-widget-title">Stay Updated</h3>
            <div className="blog-widget-content">
              <p>Get the latest stories delivered to your inbox.</p>
              <input type="email" placeholder="Your email address" className="blog-newsletter-input" />
              <button className="blog-subscribe-btn">Subscribe</button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default BlogPage;