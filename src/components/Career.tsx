import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My Education <span>&</span>
          <br /> learning
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science</h4>
                <h5>SRM Institute of Science and Technology</h5>
              </div>
              <h3>2023–NOW</h3>
            </div>
            <p>Pursuing a Bachelor of Technology in Computer Science. Active member of the Campus Life and Synergy Club, coordinating logistics for 3 major student events.</p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Intermediate (MPC)</h4>
                <h5>Board of Intermediate Education, Andhra Pradesh</h5>
              </div>
              <h3>2021–23</h3>
            </div>
            <p>Completed MPC with 87.4%.</p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Secondary School (SSC)</h4>
                <h5>Board of Secondary Education, Andhra Pradesh</h5>
              </div>
              <h3>2020–21</h3>
            </div>
            <p>Completed SSC with 100%.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
