import Kebab from "./Kebab";

function Home_card(props) {
  return (
    <div className="px-1 ml-6 " key={props.idx}>
      <div class="relative cursor-pointer dark:text-white">
        <div class="relative bg-white dark:bg-gray-800 border-2 border-indigo-200 dark:border-gray-300 rounded-lg transition duration-300 ease-in-out hover:shadow-lg dark:hover:shadow-black/30">
          <div className="flex justify-end">
            <Kebab />
          </div>
          <div className="p-2">
            <h5 className="p-1 mt-5 mb-0 truncate">
              {props.txt} {props.idx + 1} 길이가 넘치면 ...으로 표시되지롱~
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home_card;
