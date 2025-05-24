import React from "react";
import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Cards from "./Cards";

function Cards_Content() {
  const { space_id } = useParams();
  const axiosInstance = useSelector((state) => state.axiosInstance);
  const [cards, setCards] = useState([]);

  useEffect(() => {
    axiosInstance
      .get(`/cards/by-space?spaceId=${space_id}`)
      .then((result) => {
        setCards(result.data);
        console.log(result.data);
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  const handleDeleteCard = (cardId) => {
    // axiosInstance
    //   .delete(`/spaces/${spaceId}`)
    //   .then(() => {
    //     setSpaces((prevSpaces) =>
    //       prevSpaces.filter((space) => space.spaceId !== spaceId)
    //     );
    //   })
    //   .catch((e) => console.log(e));
  };

  const handleEditCard = (cardId, newTitle) => {
    // const patchData = { title: newTitle };
    // axiosInstance
    //   .patch(`/spaces/${spaceId}`, patchData)
    //   .then(() => {
    //     setSpaces((prevSpaces) =>
    //       prevSpaces.map((space) =>
    //         space.spaceId === spaceId ? { ...space, title: newTitle } : space
    //       )
    //     );
    //   })
    //   .catch((e) => console.log(e));
  };

  return (
    <div className="grid grid-rows-[1fr] h-full">
      <div className="h-full w-full overflow-auto">
        <div className="grid grid-cols-1 gap-3 px-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 h-full content-start">
          {cards.map((card, idx) => (
            <div key={idx} className="h-[250px]">
              <Cards
                cardId={card.cardId}
                title={card.title}
                cardlinks={card.cardlinks}
                handleDelete={handleDeleteCard}
                handleEdit={handleEditCard}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Cards_Content;
