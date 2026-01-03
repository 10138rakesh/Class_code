import myImage from "./my_image.jpg";

function Card() {
  return (
    <div className=" p-4 bg-white rounded-xl shadow-md w-100 text-center">
      <img
        src={myImage}
        alt="profile picture"
        className="w-[200px]  h-50 object-cover mx-auto"
      />
      <h2 className="text-lg font-semibold mt-3">Rakesh</h2>
      <p className="text-gray-600 text-sm">This is my card component</p>
    </div>
  );
}

export default Card;
