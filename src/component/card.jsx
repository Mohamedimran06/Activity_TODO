function Card(props) {
  return (
    <>
      <div style={{backgroundColor: props.bgclr}} className="px-10 py-5 border rounded-md text-center grow">
        <h1 className="text-3xl font-medium">{props.title}</h1>
        <p>{props.para}</p>
      </div>
    </>
  );
}

export default Card;
