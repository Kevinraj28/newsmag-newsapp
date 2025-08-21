import image from '../assets/breaking_news.jpg'

const Newsitem = ({title,description,src,url}) => {
  return (
    <>
      <div className="card bg-dark text-light mb-3 d-inline-block my-3 mx-3 px-2 py-2" style={{maxWidth:"345px"}}>
        <img src={src?src:image} style={{height:"200px",width:"360px"}} className="card-img-top img-fluid object-fit-cover" alt={title} />
        <div className="card-body">
          <h5 className="card-title text-truncate" title={title} style={{display: "-webkit-box",WebkitLineClamp: 2,WebkitBoxOrient: "vertical",overflow: "hidden", textOverflow: "ellipsis", height: "3em", cursor: "pointer",}}>{title.slice(0,50)}</h5>
          <p className="card-text">{description?description.slice(0,90):"Click to read more about this news story."}</p>
          <a href={url} className="btn btn-primary">Read more</a>
        </div>
      </div>
    </>
  )
}

export default Newsitem
