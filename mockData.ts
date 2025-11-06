export interface Item {
  id: string;
  title: string;
  image: string;
  description: string;
  rating?: number;
}

export const mockMovies: Item[] = [
  { id: "1", title: "Inception", image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400", description: "A mind-bending thriller" },
  { id: "2", title: "The Matrix", image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400", description: "Reality isn't what it seems" },
  { id: "3", title: "Interstellar", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400", description: "A journey beyond stars" },
  { id: "4", title: "Pulp Fiction", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400", description: "Crime stories intertwined" },
  { id: "5", title: "The Dark Knight", image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400", description: "The hero Gotham needs" },
  { id: "6", title: "Fight Club", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400", description: "First rule: don't talk about it" },
  { id: "7", title: "Forrest Gump", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400", description: "Life is like a box of chocolates" },
  { id: "8", title: "Shawshank Redemption", image: "https://images.unsplash.com/photo-1574267432644-f610cab0b177?w=400", description: "Hope springs eternal" },
  { id: "9", title: "The Godfather", image: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400", description: "An offer you can't refuse" },
  { id: "10", title: "Avengers: Endgame", image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400", description: "Whatever it takes" },
  { id: "11", title: "Titanic", image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400", description: "A love story at sea" },
  { id: "12", title: "Parasite", image: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=400", description: "Class divide thriller" },
  { id: "13", title: "Joker", image: "https://images.unsplash.com/photo-1601001815894-4bb6c81416d7?w=400", description: "Descent into madness" },
  { id: "14", title: "Avatar", image: "https://images.unsplash.com/photo-1531821875115-a0f750a01f4b?w=400", description: "Pandora awaits" },
  { id: "15", title: "Gladiator", image: "https://images.unsplash.com/photo-1570126688035-11781319d1ff?w=400", description: "Maximum entertainment" },
  { id: "16", title: "The Lord of the Rings", image: "https://images.unsplash.com/photo-1523437113738-bbd3cc89fb19?w=400", description: "One ring to rule them all" },
  { id: "17", title: "Star Wars", image: "https://images.unsplash.com/photo-1579566346927-c68383817a25?w=400", description: "The Force awakens" },
  { id: "18", title: "Jurassic Park", image: "https://images.unsplash.com/photo-1613214149663-3e96fb2fcc8d?w=400", description: "Life finds a way" },
  { id: "19", title: "Back to the Future", image: "https://images.unsplash.com/photo-1533613220915-609f661a6fe1?w=400", description: "Time travel adventure" },
  { id: "20", title: "The Lion King", image: "https://images.unsplash.com/photo-1567103472667-6898f3a79cf2?w=400", description: "Circle of life" },
  { id: "21", title: "Toy Story", image: "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=400", description: "You've got a friend in me" },
  { id: "22", title: "Spider-Man: No Way Home", image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400", description: "Multiverse adventure" },
  { id: "23", title: "Dune", image: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=400", description: "Desert planet epic" },
  { id: "24", title: "Oppenheimer", image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400", description: "Father of atomic bomb" },
];

export const mockGames: Item[] = [
  { id: "1", title: "The Witcher 3", image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400", description: "An epic RPG adventure" },
  { id: "2", title: "Red Dead Redemption 2", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400", description: "Wild West exploration" },
  { id: "3", title: "God of War", image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400", description: "Norse mythology action" },
  { id: "4", title: "Cyberpunk 2077", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400", description: "Futuristic open world" },
  { id: "5", title: "Elden Ring", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400", description: "Dark fantasy souls-like" },
  { id: "6", title: "Horizon Zero Dawn", image: "https://images.unsplash.com/photo-1554072675-66db59dba46f?w=400", description: "Post-apocalyptic robots" },
  { id: "7", title: "The Last of Us", image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=400", description: "Survival in a dying world" },
  { id: "8", title: "Ghost of Tsushima", image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400", description: "Samurai epic adventure" },
  { id: "9", title: "Minecraft", image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400", description: "Build your world" },
  { id: "10", title: "Grand Theft Auto V", image: "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?w=400", description: "Los Santos crime saga" },
  { id: "11", title: "Fortnite", image: "https://images.unsplash.com/photo-1640955014216-75201056c829?w=400", description: "Battle royale champion" },
  { id: "12", title: "League of Legends", image: "https://images.unsplash.com/photo-1625805866449-3589fe3f71a3?w=400", description: "MOBA classic" },
  { id: "13", title: "Call of Duty", image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400", description: "FPS warfare" },
  { id: "14", title: "Zelda: Breath of the Wild", image: "https://images.unsplash.com/photo-1585504198199-20277593b94f?w=400", description: "Open-world Hyrule" },
  { id: "15", title: "Dark Souls III", image: "https://images.unsplash.com/photo-1589241062272-c0a000072dfa?w=400", description: "Punishing dark fantasy" },
  { id: "16", title: "Assassin's Creed Valhalla", image: "https://images.unsplash.com/photo-1580234811497-9df7fd2f357e?w=400", description: "Viking conquest" },
  { id: "17", title: "Final Fantasy XIV", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400", description: "MMORPG adventure" },
  { id: "18", title: "Valorant", image: "https://images.unsplash.com/photo-1615680022647-99c397cbcaea?w=400", description: "Tactical shooter" },
  { id: "19", title: "Overwatch 2", image: "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?w=400", description: "Hero-based shooter" },
  { id: "20", title: "Spider-Man", image: "https://images.unsplash.com/photo-1614028674026-a65e31bfd27c?w=400", description: "Swing through NYC" },
  { id: "21", title: "Resident Evil 4", image: "https://images.unsplash.com/photo-1580234811497-9df7fd2f357e?w=400", description: "Survival horror classic" },
  { id: "22", title: "Halo Infinite", image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400", description: "Master Chief returns" },
  { id: "23", title: "Baldur's Gate 3", image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400", description: "D&D RPG masterpiece" },
  { id: "24", title: "Stardew Valley", image: "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?w=400", description: "Peaceful farming sim" },
];

export const mockBooks: Item[] = [
  { id: "1", title: "1984", image: "https://images.unsplash.com/photo-1495640452972-dc503361c2d5?w=400", description: "Dystopian surveillance state" },
  { id: "2", title: "To Kill a Mockingbird", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400", description: "Southern Gothic masterpiece" },
  { id: "3", title: "The Great Gatsby", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400", description: "Jazz Age glamour and tragedy" },
  { id: "4", title: "Pride and Prejudice", image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400", description: "Classic romance novel" },
  { id: "5", title: "Harry Potter", image: "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=400", description: "Magical wizarding world" },
  { id: "6", title: "The Hobbit", image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400", description: "Middle-earth adventure" },
  { id: "7", title: "Dune", image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400", description: "Desert planet epic" },
  { id: "8", title: "Brave New World", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400", description: "Futuristic society critique" },
  { id: "9", title: "The Lord of the Rings", image: "https://images.unsplash.com/photo-1531988042231-d39a9cc12a9a?w=400", description: "Epic fantasy trilogy" },
  { id: "10", title: "The Catcher in the Rye", image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400", description: "Coming of age classic" },
  { id: "11", title: "The Hunger Games", image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400", description: "Dystopian survival" },
  { id: "12", title: "Game of Thrones", image: "https://images.unsplash.com/photo-1527176930608-09cb256ab504?w=400", description: "Fantasy political intrigue" },
  { id: "13", title: "The Da Vinci Code", image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=400", description: "Mystery thriller" },
  { id: "14", title: "Twilight", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400", description: "Vampire romance saga" },
  { id: "15", title: "The Alchemist", image: "https://images.unsplash.com/photo-1518398046578-8cca57782e17?w=400", description: "Spiritual journey" },
  { id: "16", title: "Sherlock Holmes", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400", description: "Classic detective stories" },
  { id: "17", title: "The Shining", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400", description: "Horror masterpiece" },
  { id: "18", title: "Percy Jackson", image: "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=400", description: "Greek mythology adventure" },
  { id: "19", title: "The Fault in Our Stars", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400", description: "Young adult romance" },
  { id: "20", title: "Gone Girl", image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400", description: "Psychological thriller" },
  { id: "21", title: "The Handmaid's Tale", image: "https://images.unsplash.com/photo-1495640452972-dc503361c2d5?w=400", description: "Dystopian feminism" },
  { id: "22", title: "Ready Player One", image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400", description: "Virtual reality adventure" },
  { id: "23", title: "The Martian", image: "https://images.unsplash.com/photo-1446941611757-91d2c3bd3d45?w=400", description: "Survival on Mars" },
  { id: "24", title: "Where the Crawdads Sing", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400", description: "Southern mystery" },
];

// Recommendations function that will be replaced with ML API call
export async function getRecommendations(
  category: "movies" | "games" | "books",
  favorites: string[]
): Promise<Item[]> {
  // TODO: Replace this with actual ML API call
  // const response = await fetch('/api/recommendations', {
  //   method: 'POST',
  //   body: JSON.stringify({ category, favorites })
  // });
  // return response.json();

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Mock recommendations based on category
  const data = category === "movies" ? mockMovies : category === "games" ? mockGames : mockBooks;
  
  // Return random items that aren't in favorites
  return data
    .filter((item) => !favorites.includes(item.id))
    .sort(() => Math.random() - 0.5)
    .slice(0, 6);
}
