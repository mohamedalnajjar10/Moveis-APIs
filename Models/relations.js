const Review = require("./review");
const User = require("./users");
const Movies = require("./movies");

Movies.hasMany(Review, { foreignKey: "movieId", onDelete: "CASCADE" });
Review.belongsTo(Movies, { foreignKey: "movieId" });

User.hasMany(Review, { foreignKey: "userId" });
Review.belongsTo(User, { foreignKey: "userId" });
