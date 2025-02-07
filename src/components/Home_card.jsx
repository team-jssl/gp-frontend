import Kebab from "./Kebab";

function Home_card(props) {
  return (
    <div className="px-1 ml-6 " key={props.idx}>
      <div className="w-full shadow-md border-1 border-zinc-100">
        <div className="flex justify-end">
          <Kebab />
        </div>
        <div className="p-4">
          <h5 className="mt-5 mb-0 text-wrap">{props.txt} {props.idx + 1}</h5>
        </div>
      </div>
    </div>
  );
}

export default Home_card;
