function Character({ character }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <img
        src={character.img}
        alt={character.name}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      <h3 className="text-xl font-bold text-gray-800 mb-2">{character.name}</h3>
      <p className="text-gray-600 mb-1">
        <span className="font-semibold">Portrayed by:</span> {character.portrayed}
      </p>
      <div className="flex flex-wrap gap-1 mt-3">
        {character.occupation.map((job, index) => (
          <span
            key={index}
            className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
          >
            {job}
          </span>
        ))}
      </div>
      <p className="text-sm text-gray-500 mt-3">
        Status: <span className="font-medium">{character.status}</span>
      </p>
    </div>
  );
}

export default Character;