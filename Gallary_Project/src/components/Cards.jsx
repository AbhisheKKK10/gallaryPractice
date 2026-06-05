
const Cards = (props) => {
  return (
    <div>
      <a href={props.elem.url} target="_blank" rel="noopener noreferrer">
        <div className='h-60 w-60 bg-gray-300 rounded-2xl overflow-hidden hover:scale-110 transition-transform duration-100 hover:shadow-lg hover:shadow-amber-700'>
          <img src={props.elem.download_url} className='h-full object-cover ' alt="" />
        </div>
        <h2 className='text-white text-lg font-bold'>{props.elem.author}</h2>

       </a>
    </div>
  );
}

export default Cards;
