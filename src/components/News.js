import React, {useEffect,useState} from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props) => {

  const [articles , setArticles] = useState([])
  const [loading , setLoading] = useState(true)
  const [page , setPage] = useState(1)
  const [totalResults , settotalResults] = useState(0)

  const capitalizeFirstLetter = (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);

  }
  const upDateNews = async () => {
    props.setProgress(10);
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=1&pageSize=${props.pageSize}`;
    setLoading(true)
    let data = await fetch(url)
    props.setProgress(30);
    let parseData = await data.json()
    props.setProgress(50);
    setArticles(parseData.articles)
    setLoading(false)
    settotalResults(parseData.totalResults)
    props.setProgress(100);
  }

  useEffect(() =>{
      document.title = `${ capitalizeFirstLetter(props.category)} - EveryNews`;
      upDateNews();
      // eslint-disable-next-line
  },[])

  // const handlePrevClick  = async ()  => {
  //   setPage(page - 1)
  //   upDateNews()
  // }
  // const handleNextClick = async () =>{
  //   setPage(page + 1)
  //   upDateNews()
  // }


  const fetchMoreData = async() => {
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page + 1}&pageSize=${props.pageSize}`;
    setPage(page + 1)
    let data = await fetch(url)
    let parseData = await data.json()
    setArticles(articles.concat(parseData.articles))
    settotalResults( parseData.totalResults) 
  };
  
  return (
    <>
      <h2 className="text-center" style={{marginTop : '80px' , marginBottom : '30px'}}>
        Every News - Top {capitalizeFirstLetter(props.category)} Headlines
      </h2>
      {loading && <Spinner/> }
      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length !== totalResults}
        loader={<Spinner />}
      >
      <div className="container">
        <div className="container"></div>
          <div className="row my-4">
            {articles.map((element) => {
              return (
                <div className="col-md-3 mb-5" key={element.url}>
                  <NewsItem
                    title={element.title ? element.title.slice(0, 45) : ""}
                    description={element.description ? element.description.slice(0, 88) : ""}
                    imageUrl={
                      element.urlToImage
                        ? element.urlToImage
                        :  "https://a4.espncdn.com/combiner/i?img=%2Fi%2Fcricket%2Fcricinfo%2F1219926_1296x729.jpg"
                    }
                    newsUrl={element.url}
                    author={element.author ? element.author : "Unknown"}
                    publishedAt={element.publishedAt}
                    source={element.source.name}
                    badgeColor={props.badgeColor}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </InfiniteScroll>
    </>
  );
}



News.defaultProps = {
    country : 'us',
    pageSize: 8,
    category : 'general'

  }
News.propTypes = {
    country : PropTypes.string,
    pageSize : PropTypes.number,
    category : PropTypes.string

  }
export default News


