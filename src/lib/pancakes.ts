/** Ladle's sample pancake recipe, with the amounts Ladle works out for 1 to 4 servings. */
export const ingredients = [
  ["½ cup", "1 cup", "1½ cups", "2 cups", "flour"],
  ["1 tsp", "2 tsp", "3 tsp", "4 tsp", "baking powder"],
  ["½ tbsp", "1 tbsp", "1½ tbsp", "2 tbsp", "sugar"],
  ["½", "1", "1½", "2", "egg"],
  ["⅜ cup", "¾ cup", "1⅛ cups", "1½ cups", "milk"],
  ["½ tbsp", "1 tbsp", "1½ tbsp", "2 tbsp", "butter"],
  ["¼ cup", "½ cup", "¾ cup", "1 cup", "blueberries"],
].map((row) => ({ name: row[4], amounts: row.slice(0, 4) }));
