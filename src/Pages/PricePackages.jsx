import { Link } from "react-router-dom";
import "./PricePackages.scss";
import Top from "../Components/Top";
const PricePackages = () => {
  return (
    <>
      <Top contentline="Flexible Pricing Plans" />
      <div className="container my-12 md:ms-12">
        <div className="text-center ">
          <h4 className="text-3xl py-3 font-bold text-gray-600 ">
            CHOOSE YOUR PLAN
          </h4>
          <p className="text-lg py-3 text-gray-500">
            We have experience working with large and small businesses and{" "}
            <br />
            are ready to develop a targeted strategy and plan that’s just right
            for you.
          </p>
        </div>
        <div className="row flex justify-center items-center  flex-col md:flex-row ">
          <div className="col-md-4 mx-2 pricing-tableFirst hover:scale-105 transition-all">
            <div className="pricing-table  border-2  purple bg-secondary-100">
              <h2 className="text-4xl font-bold">Premium SEO</h2>
              <h5 className="text-sm  pt-2">
                Get the basics to start organizing your inventory today
              </h5>
              <h1 className="text-xl pt-5">
                <b className="font-bold text-5xl text-primary-100 ">$5000</b>
                /month
              </h1>
              {/* <h5 className="py-2">(1 Free Month if Paid Annually)</h5> */}
              {/* <div className="my-9 px-1 w-full md:w-1/2 lg:my-8 lg:px-4 lg:w-1/2"> */}
              <Link
                to="/Checkout"
                className="my-2 whitespace-nowrap inline-flex items-center justify-center px-4 py-3 border border-transparent rounded-md shadow-sm text-xl font-medium text-grey bg-primary-100 hover:bg-[#00CCB3]"
              >
                Start Now
              </Link>
              {/* </div> */}
              <div className="pricing-features text-2xl ">
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#0290F7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  Comprehensive website audit and analysis
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#0290F7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  Keyword research and optimization for 20 keywords
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#0290F7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  On-page optimization, and content optimization
                  {/* 
                  including meta
                  tags, headings, */}
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#0290F7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  High-quality backlink building (30 backlinks)
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#0290F7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  Quarterly performance reports and analytics tracking
                </div>{" "}
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#0290F7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  Social media integration and optimization
                </div>{" "}
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#0290F7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  Dedicated account manager and ongoing consultation
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4 mx-2 hover:scale-105 transition-all">
            <div className="pricing-table border-2 purple bg-secondary-100">
              <h2 className="text-4xl font-bold">Enterprise SEO</h2>
              <h5 className="text-sm  pt-2">
                Grow Faster by adding more users to help you run your business
              </h5>
              <h1 className="text-xl pt-5">
                <b className="font-bold text-5xl text-primary-100 ">$10000</b>
                /month
              </h1>
              {/* <h5 className="py-2">(1 Free Month if Paid Annually)</h5> */}
              {/* <div className="my-9 px-1 w-full md:w-1/2 lg:my-8 lg:px-4 lg:w-1/2"> */}
              <Link
                to="/Checkout"
                className="my-2 whitespace-nowrap inline-flex items-center justify-center px-4 py-3 border border-transparent rounded-md shadow-sm text-xl font-medium text-grey bg-primary-100 hover:bg-[#00CCB3] "
              >
                Start Now
              </Link>
              {/* </div> */}
              <div className="pricing-features text-2xl ">
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#0290F7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  Extensive website audit and competitor analysis
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#0290F7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  Keyword research and optimization up to 50 keywords
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#0290F7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  Advanced on-page optimization, including schema markup
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#0290F7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  High-authority backlink building (50 backlinks)
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#0290F7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  Monthly performance reports with competitor comparison
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#0290F7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  Social media management and content creation (5 posts/week)
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#0290F7"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  Bi-weekly strategy meetings with an SEO expert
                </div>
              </div>
              {/* <div className="price-tag">
                <span className="symbol">$</span>
                <span className="amount">9,500</span>
                <span className="after"></span>
              </div>
              <a className="price-button" href="#">
                Reservar
              </a> */}
            </div>
          </div>
          <div className="col-md-4 mx-2 hover:scale-105 transition-all">
            <div className="pricing-table border-2 Recommended  purple ">
              <h2 className="text-4xl font-bold"> Custom SEO</h2>
              <h5 className="text-sm  pt-2">
                Extensive website audit and competitor analysis
              </h5>
              <div className="">
                <h1 className="text-xl pt-5">
                  <b className="font-bold text-5xl text-primary-100 ">$15000</b>
                  /month
                </h1>
                {/* <h5 className="py-2">(1 Free Month if Paid Annually)</h5> */}
                <Link
                  to="/Checkout"
                  className="my-2 whitespace-nowrap inline-flex items-center justify-center px-4 py-3  rounded-md shadow-sm text-xl font-medium text-white bg-primary-100 hover:bg-[#00CCB3] hover:scale-105 transition-all"
                >
                  Start Now
                </Link>
              </div>
              <div className="pricing-features text-2xl ">
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#00CCB3"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  Tailored SEO strategy on your unique business
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#00CCB3"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  Thorough website audit, competitor analysis
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#00CCB3"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  Keyword research and optimization for keywords
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#00CCB3"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  On-page optimization, content creation, A/B testing
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#00CCB3"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  High-quality, personalized backlink building strategy
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#00CCB3"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  Detailed quarterly reports with conversion tracking
                </div>
                <div className="feature flex items-center  ">
                  <svg
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7.2605L6.75 12.0105L16.5 2.0105"
                      stroke="#00CCB3"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  24/7 access to a dedicated SEO team for support
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PricePackages;
