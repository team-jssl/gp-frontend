import Kebab from "./Kebab";

function Home_card(props) {
  return (
    <div className="px-1 ml-6 " key={props.idx}>
      <div class="relative cursor-pointer dark:text-white">
        <span class="absolute top-0 left-0 w-full h-full mt-2 ml-2 bg-indigo-200 rounded-lg dark:bg-gray-200"></span>
        <div class="relative bg-white dark:bg-gray-800 border-2 border-indigo-300 dark:border-gray-300 rounded-lg hover:scale-105 transition duration-500">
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
